'use client'
import { motion, useInView } from 'framer-motion'
import React, { useActionState, useRef, useEffect } from 'react'
import localFont from 'next/font/local';
import { FaLocationDot } from 'react-icons/fa6';
import { MailIcon } from '../Icons';
import Link from 'next/link';
import Script from 'next/script';
import { submitContactForm, type FormState } from '../../contact/actions';

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

const polly = localFont({
    src: [
        {
            path: '../../../../public/Polly-Regular.otf',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../../../../public/Polly-light.otf',
            weight: '300',
            style: 'normal',
        },
        {
            path: '../../../../public/Polly-Thin.otf',
            weight: '200',
            style: 'normal',
        },
    ],
})

declare global {
    interface Window {
        grecaptcha?: {
            ready: (cb: () => void) => void
            execute: (siteKey: string, options: { action: string }) => Promise<string>
        }
    }
}

const initialState: FormState = { success: false, error: '' }

export default function ContactPage() {
    const ref = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });
    const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

    // Reset form on success
    useEffect(() => {
        if (state.success && formRef.current) {
            formRef.current.reset();
        }
    }, [state.success]);

    // Inject reCAPTCHA token before submission
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        if (RECAPTCHA_SITE_KEY && window.grecaptcha) {
            try {
                const token = await new Promise<string>((resolve, reject) => {
                    window.grecaptcha!.ready(() => {
                        window.grecaptcha!
                            .execute(RECAPTCHA_SITE_KEY!, { action: 'contact_form' })
                            .then(resolve)
                            .catch(reject)
                    })
                })
                formData.set('recaptchaToken', token)
            } catch {
                // Continue without token if reCAPTCHA fails
            }
        }
        formAction(formData)
    }

    return (
        <div className="relative w-full overflow-hidden bg-black">
            {RECAPTCHA_SITE_KEY && (
                <Script
                    src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
                    strategy="lazyOnload"
                />
            )}
            {/* Hero section with responsive video background */}
            <div className="relative w-full flex items-center justify-center min-h-[420px] lg:min-h-screen">
                <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src="/contact-bg.mp4"
                    preload="metadata"
                    autoPlay
                    muted
                    loop
                    playsInline
                />
                <div className="absolute inset-0 bg-black/50" />
                <div
                    ref={ref}
                    className="relative z-10 w-full max-w-[1140px] pt-[150px] pb-[50px] lg:pb-0 lg:pt-0 mx-auto px-3 sm:px-8 lg:px-[25px] gap-2"
                >
                    <motion.h1
                        className={`text-[#D0B897] uppercase font-[300] text-[24px] sm:text-[27px] lg:text-[30px] ${polly.className}`}
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                        transition={{
                            duration: 0.8,
                            ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                    >
                        Contact
                    </motion.h1>
                    <motion.p
                        className={`text-[#D0B897] uppercase font-[300] text-[18px] sm:text-[20px] mt-[15px] box-border whitespace-pre-line [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 1,
                            ease: 'easeOut',
                            delay: 0.3,
                        }}
                    >
                        Anderson Family Office maintains a limited external presence.
                    </motion.p>
                    <motion.p
                        className="text-[#D5B68D] lg:text-[17px] text-[15px] mt-[15px] box-border whitespace-pre-line"
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 1,
                            ease: 'easeOut',
                            delay: 0.3,
                        }}
                    >
                        Professional inquiries, strategic introductions, and institutional counterparties may
                        contact the office using the details below.
                    </motion.p>
                    <motion.p
                        className="text-[#D5B68D] lg:text-[17px] text-[15px] mt-[15px] box-border whitespace-pre-line"
                        initial={{ opacity: 0, y: 50 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 1,
                            ease: 'easeOut',
                            delay: 0.3,
                        }}
                    >
                        All communications are treated confidentially.
                    </motion.p>
                    <motion.div
                        className="mt-[30px] space-y-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.8,
                            ease: 'easeOut',
                            delay: 0.3,
                        }}
                    >
                        <Link
                            href="mailto:office@andersonfamilyoffice.ch"
                            className="inline-flex items-center gap-2"
                        >
                            <span className="text-[#D5B68D]">
                                <MailIcon width={15} height={15} color="#D5B68D" />
                            </span>
                            <span className="text-[#D5B68D] ml-[5px]">
                                office@andersonfamilyoffice.ch
                            </span>
                        </Link>
                        <span className="flex items-center gap-2 mt-[15px]">
                            <span className="text-[#D5B68D]">
                                <FaLocationDot size={15} color="#D5B68D" />
                            </span>
                            <span className="text-[#D5B68D] ml-[2px] sm:ml-[5px] text-[14px] sm:text-[17px]">
                                Switzerland | Operating Internationally
                            </span>
                        </span>
                    </motion.div>
                </div>
            </div>

            {/* Form section with responsive split background */}
            <div className="relative w-full">
                {/* Background container */}
                <div className="absolute inset-0 h-full w-full">
                    {/* Desktop / tablet background with 80/20 split */}
                    <div className="hidden md:flex h-full w-full">
                        <div
                            className="h-full w-[80%] bg-cover bg-top"
                            style={{ backgroundImage: "url(/tree.jpg)" }}
                        />
                        <div
                            className="h-full w-[20%] bg-repeat"
                            style={{ backgroundImage: "url(/tree.jpg)" }}
                        />
                    </div>
                    {/* Mobile single background */}
                    <div
                        className="md:hidden h-full w-full bg-cover bg-top"
                        style={{ backgroundImage: "url(/tree.jpg)" }}
                    />
                </div>
                <div className="absolute inset-0 w-full h-full bg-black/50" />

                {/* Content overlay */}
                <div className="relative z-10 w-full px-6 sm:px-8 lg:px-[95px] py-16 md:py-24 lg:py-[150px]">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                        className={`text-[#D0B897] text-[24px] sm:text-[32px] lg:text-[40px] uppercase font-[300] mb-10 sm:mb-[100px] text-center [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
                    >
                        Professional introductions and institutional matters may be submitted using the form below.
                    </motion.h2>
                    <form ref={formRef} className="max-w-[1440px] mx-auto" onSubmit={handleSubmit}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-[30px] sm:gap-y-[40px]">
                                <div>
                                    <input
                                        type="text"
                                        name="firstName"
                                        placeholder="First Name*"
                                        required
                                        className="w-full bg-transparent text-[#FFCF8D] placeholder:text-[#D8B790] border-0 border-b border-[#D0B897] pb-2 outline-none focus:border-[#D0B897] transition-colors"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="text"
                                        name="lastName"
                                        placeholder="Last Name*"
                                        required
                                        className="w-full bg-transparent text-[#FFCF8D] placeholder:text-[#D8B790] border-0 border-b border-[#D0B897] pb-2 outline-none focus:border-[#D0B897] transition-colors"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="tel"
                                        name="phone"
                                        placeholder="Phone Number*"
                                        required
                                        className="w-full bg-transparent text-[#FFCF8D] placeholder:text-[#D8B790] border-0 border-b border-[#D0B897] pb-2 outline-none focus:border-[#D0B897] transition-colors"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email Address*"
                                        required
                                        className="w-full bg-transparent text-[#FFCF8D] placeholder:text-[#D8B790] border-0 border-b border-[#D0B897] pb-2 outline-none focus:border-[#D0B897] transition-colors"
                                    />
                                </div>
                            </div>
                            <div className="mt-8">
                                <textarea
                                    name="message"
                                    placeholder="Tell Us How We Can Help*"
                                    required
                                    rows={4}
                                    className="w-full bg-transparent text-[#FFCF8D] placeholder:text-[#D8B790] border-0 border-b border-[#D0B897] pb-2 outline-none focus:border-[#D0B897] transition-colors resize-none"
                                />
                            </div>
                            {state.success && (
                                <p className="mt-4 text-[#D0B897] text-sm sm:text-base">
                                    Your correspondence has been received. Submissions are reviewed confidentially and responses are provided at the discretion of the office.
                                </p>
                            )}
                            {state.error && (
                                <p className="mt-4 text-red-400 text-sm sm:text-base">
                                    {state.error}
                                </p>
                            )}
                            <div className="mt-8 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={isPending}
                                    style={{ border: '0.5px solid #212121' }}
                                    className={`px-8 sm:px-10 py-3 sm:py-4 bg-black text-[#D0B897] hover:bg-[#D0B897] hover:text-black hover:scale-105 cursor-pointer transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-black disabled:hover:text-[#D0B897] ${polly.className}`}
                                >
                                    {isPending ? 'Sending...' : 'Submit'}
                                </button>
                            </div>
                        </motion.div>
                    </form>
                    <div className="mt-[30px] text-center">
                        <p className="text-[#D5B68D] lg:text-[17px] text-[14px] mt-[25px] box-border whitespace-pre-line">Due to the private nature of the office, not all communications may receive a response.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
