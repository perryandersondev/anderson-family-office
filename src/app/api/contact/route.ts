import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { buildContactEmailHtml } from './ContactFormEmail'

const ADMIN_EMAIL = process.env.CONTACT_EMAIL || 'office@andersonfamilyoffice.ch'
const FROM_EMAIL = process.env.FROM_EMAIL || 'office@andersonfamilyoffice.ch'
const FROM_NAME = process.env.FROM_NAME || 'Anderson Family Office'

async function verifyRecaptcha(token: string): Promise<boolean> {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY
    if (!secretKey) {
        console.warn('RECAPTCHA_SECRET_KEY is not configured, skipping verification')
        return true
    }

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 5000)

    try {
        const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                secret: secretKey,
                response: token,
            }),
            signal: controller.signal,
        })

        const data = await response.json()
        return data.success && data.score >= 0.5
    } catch (err) {
        console.error('reCAPTCHA verification request failed:', err)
        // Allow submission if Google API is unreachable to avoid blocking legitimate users
        return true
    } finally {
        clearTimeout(timeout)
    }
}

export async function POST(request: Request) {
    try {
        const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
        if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
            console.error('SMTP configuration is incomplete')
            return NextResponse.json(
                { error: 'Email service is not configured' },
                { status: 500 }
            )
        }

        const body = await request.json()
        const { firstName, lastName, phone, email, message, recaptchaToken } = body

        if (!firstName || !lastName || !email || !message || !phone) {
            return NextResponse.json(
                { error: 'Missing required fields: firstName, lastName, phone, email, message' },
                { status: 400 }
            )
        }

        // Verify reCAPTCHA
        if (process.env.RECAPTCHA_SECRET_KEY) {
            if (!recaptchaToken) {
                return NextResponse.json(
                    { error: 'reCAPTCHA verification failed' },
                    { status: 400 }
                )
            }

            const isHuman = await verifyRecaptcha(recaptchaToken)
            if (!isHuman) {
                return NextResponse.json(
                    { error: 'reCAPTCHA verification failed. Please try again.' },
                    { status: 403 }
                )
            }
        }

        // Build email HTML
        const emailHtml = buildContactEmailHtml({
            firstName,
            lastName,
            phone: phone || undefined,
            email,
            message,
        })

        // Create SMTP transporter
        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: Number(SMTP_PORT),
            secure: false,
            auth: {
                user: SMTP_USER,
                pass: SMTP_PASS,
            },
        })

        await transporter.sendMail({
            from: `${FROM_NAME} <${FROM_EMAIL}>`,
            to: ADMIN_EMAIL,
            replyTo: email,
            subject: `Contact Form: ${firstName} ${lastName}`,
            html: emailHtml,
        })

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Email send error:', error)
        return NextResponse.json(
            { error: 'Failed to send email' },
            { status: 500 }
        )
    }
}
