'use client'

import { motion, useInView } from 'framer-motion'
import React, { useRef } from 'react'
import localFont from 'next/font/local'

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

const Index = () => {
    const heroRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 })

    const paragraphs = [
        'Anderson Family Office is committed to protecting the privacy and confidentiality of all visitors and correspondents.',
        'Any personal information voluntarily submitted through this website, including contact details or inquiries, is treated as strictly confidential and is used solely for the purpose of responding to the relevant communication.',
        'Anderson Family Office does not sell, rent, distribute, or share personal data with third parties except where required by applicable law or regulatory obligation.',
        'Appropriate technical and organizational measures are maintained to safeguard personal information against unauthorized access, disclosure, or misuse.',
        'Visitors may request access to, correction of, or deletion of their personal data by contacting the office directly.',
        'This website may use essential technical cookies required for basic functionality. No marketing or profiling cookies are employed.'
    ]

    return (
        <div className="relative w-full overflow-hidden bg-black">
            {/* Hero section - matches Company page spacing */}
            <div
                ref={heroRef}
                className="relative lg:min-h-screen w-full overflow-hidden bg-black lg:py-0 py-[50px] flex flex-col items-center justify-center"
            >
                <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src="/Company - anderson.mp4"
                    preload="metadata"
                    autoPlay
                    muted
                    loop
                    playsInline
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative z-10 flex flex-col mt-[130px] items-start gap-2 justify-end lg:px-[95px] px-[20px] max-w-[1140px] mx-auto w-full">
                    <motion.h1
                        className={`text-[#D0B897] uppercase font-[300] lg:text-[30px] text-[27px] ${polly.className}`}
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={isHeroInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                        transition={{
                            duration: 0.8,
                            ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                    >
                        Privacy Policy
                    </motion.h1>
                </div>
                {/* Content section - animate stays visible after first view (useInView once: true) */}
                <div
                    ref={contentRef}
                    className="relative w-full mt-[20px] flex flex-col items-center"
                >
                    <div className="max-w-[1140px] mx-auto lg:px-[95px] px-[20px] w-full">
                        <motion.div
                            className="text-[#D0B897] flex flex-col gap-[30px] text-[17px] box-border leading-[170%] tracking-[0.5px]"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.8,
                                ease: [0.25, 0.46, 0.45, 0.94],
                            }}
                        >
                            {paragraphs.map((text, i) => (
                                <p key={i}>{text}</p>
                            ))}
                        </motion.div>
                    </div>
                </div>
                {/* <div className="h-[90px]" /> */}
            </div>


        </div>
    )
}

export default Index
