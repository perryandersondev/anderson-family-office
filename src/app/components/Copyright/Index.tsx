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
    const isInView = useInView(heroRef, { once: true, amount: 0.3 });
    return (
        <div className="relative w-full overflow-hidden bg-black">
            {/* Hero section - matches Company page spacing */}
            <div
                ref={heroRef}
                className="relative lg:min-h-screen w-full overflow-hidden bg-black flex flex-col items-start py-[50px] lg:py-0 justify-center"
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
                <div className="relative z-10 gap-2 mt-[130px] px-[20px] lg:px-[95px] max-w-[1140px] mx-auto w-full">
                    <motion.h1
                        className={`text-[#D0B897] uppercase font-[300] lg:text-[30px] text-[27px] ${polly.className}`}
                        initial={{ opacity: 0, y: 30, scale: 0.95 }}
                        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                        transition={{
                          duration: 0.8,
                          ease: [0.25, 0.46, 0.45, 0.94]
                        }}
                    >
                        Copyright
                    </motion.h1>
                </div>
                {/* Content section - animate stays visible after first view (useInView once: true) */}
                <div
                    ref={contentRef}
                    className="relative w-full mt-[20px] flex flex-col items-center"
                >
                    <div className="max-w-[1140px] mx-auto lg:px-[95px] px-[20px] w-full">
                        <motion.div
                            className="text-[#D0B897] text-[17px] box-border"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                              duration: 1,
                              ease: "easeOut",
                              delay: 0.3
                            }}
                        >
                            <strong>© Anderson Family Office.</strong>
                            <br />
                            <strong className='my-[10px] block'>All rights reserved.</strong>
                            All content, text, logos, design elements, and materials contained on this website are the
                            exclusive property of Anderson Family Office unless otherwise stated.
                        </motion.div>

                        <motion.div
                            className="text-[#D0B897] text-[17px] mt-[10px] box-border"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                              duration: 1,
                              ease: "easeOut",
                              delay: 0.3
                            }}
                        >
                            No part of this website may be reproduced, distributed, modified, or transmitted in any
                            form without prior written consent.
                        </motion.div>
                    </div>
                </div>
                {/* <div className="h-[90px]" /> */}
            </div>


        </div>
    )
}

export default Index
