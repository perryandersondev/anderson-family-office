'use server'

import nodemailer from 'nodemailer'
import { buildContactEmailHtml } from '../api/contact/ContactFormEmail'

const ADMIN_EMAIL = process.env.CONTACT_EMAIL || 'office@andersonfamilyoffice.ch'
const FROM_EMAIL = process.env.FROM_EMAIL || 'office@andersonfamilyoffice.ch'
const FROM_NAME = process.env.FROM_NAME || 'Anderson Family Office'

export type FormState = {
    success: boolean
    error: string
}

async function verifyRecaptcha(token: string): Promise<boolean> {
    const secretKey = process.env.RECAPTCHA_SECRET_KEY
    if (!secretKey) return true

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
    } catch {
        return true
    } finally {
        clearTimeout(timeout)
    }
}

export async function submitContactForm(
    _prevState: FormState,
    formData: FormData
): Promise<FormState> {
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const phone = formData.get('phone') as string
    const email = formData.get('email') as string
    const message = formData.get('message') as string
    const recaptchaToken = formData.get('recaptchaToken') as string

    if (!firstName || !lastName || !email || !message || !phone) {
        return { success: false, error: 'Please fill in all required fields.' }
    }

    // Verify reCAPTCHA
    if (process.env.RECAPTCHA_SECRET_KEY && recaptchaToken) {
        const isHuman = await verifyRecaptcha(recaptchaToken)
        if (!isHuman) {
            return { success: false, error: 'reCAPTCHA verification failed. Please try again.' }
        }
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
        return { success: false, error: 'Email service is not configured.' }
    }

    try {
        const emailHtml = buildContactEmailHtml({
            firstName,
            lastName,
            phone: phone || undefined,
            email,
            message,
        })

        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: Number(SMTP_PORT),
            secure: false,
            auth: { user: SMTP_USER, pass: SMTP_PASS },
        })

        await transporter.sendMail({
            from: `${FROM_NAME} <${FROM_EMAIL}>`,
            to: ADMIN_EMAIL,
            replyTo: email,
            subject: `Contact Form: ${firstName} ${lastName}`,
            html: emailHtml,
        })

        return { success: true, error: '' }
    } catch (error) {
        console.error('Email send error:', error)
        return { success: false, error: 'Failed to send message. Please try again.' }
    }
}
