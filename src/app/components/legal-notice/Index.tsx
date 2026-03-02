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

const LegalNotice = () => {
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const isHeroInView = useInView(heroRef, { once: true, amount: 0.3 })
  const isContentInView = useInView(contentRef, { once: true, amount: 0.2 })

  const paragraphs = [
    'Anderson Family Office is a privately held family investment office established for the purpose of managing and deploying proprietary capital on behalf of the Anderson family. The information contained on this website is provided for general informational purposes only and does not constitute an offer, solicitation, recommendation, or advice to engage in any investment activity or financial transaction.',
    'Anderson Family Office does not provide wealth management services, investment advisory services, or financial products to third parties. All investment activity is conducted on a principal basis using internal capital.',
    'Access to this website does not create any contractual, fiduciary, or advisory relationship between the visitor and Anderson Family Office.',
    'While reasonable efforts are made to ensure the accuracy of the information presented, no representation or warranty is given as to its completeness or timeliness. Anderson Family Office assumes no liability for any reliance placed on the content of this website.',
    'Jurisdiction and governing law shall be subject to the applicable laws of Switzerland.',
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
            Legal Notice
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
            animate={isContentInView ? { opacity: 1, y: 0 } : {}}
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

export default LegalNotice
