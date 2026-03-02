'use client'
import React from 'react'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import localFont from 'next/font/local';
import SecondSec from '../components/company/SecondSec';
import ThirdSec from '../components/company/ThirdSec';
import ForthSec from '../components/company/ForthSec';
const polly = localFont({
  src: [
    {
      path: '../../../public/Polly-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../public/Polly-light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../../public/Polly-Thin.otf',
      weight: '200',
      style: 'normal',
    },
  ],
})
const Company = () => {
  console.log(polly.className);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <>
      <div className="relative lg:min-h-screen w-full overflow-hidden bg-black lg:py-[130px] pb-[50px] flex flex-col items-center justify-end">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/Company - anderson.mp4"
          preload="metadata"
          autoPlay
          muted
          loop
          playsInline
        />
        <div ref={ref} className='relative z-10 flex flex-col lg:px-[25px] px-[20px] items-start gap-2 mt-[150px] justify-end max-w-[1140px] mx-auto'>
          <motion.h1
            className={`text-[#D0B897] uppercase font-[300] lg:text-[30px] text-[27px] [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
          >
            Our Office
          </motion.h1>
          <motion.p
            className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[15px] box-border  whitespace-pre-line'
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.3
            }}
          >
            Anderson Family Office was established to oversee the long-term preservation and
            growth of family capital across generations.
          </motion.p>
          <motion.p
            className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[10px] box-border  whitespace-pre-line'
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.3
            }}
          >
            The office operates under the direction of the sole family principal and senior advisors.
          </motion.p>
          <motion.p
            className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[10px] box-border  whitespace-pre-line'
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.3
            }}
          >
            We operate independently and are not affiliated with financial institutions, banks, or
            external advisory firms.
          </motion.p>
          <motion.p
            className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[10px] box-border  whitespace-pre-line'
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.3
            }}
          >
            This structure allows for flexibility, decisive execution, and full
            alignment with long-term objectives.
          </motion.p>
          <motion.p
            className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[10px] box-border  whitespace-pre-line'
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.3
            }}
          >
            The office maintains a conservative governance framework, emphasizing capital
            discipline, risk management, and operational discretion.
          </motion.p>
          <motion.p
            className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[10px] box-border whitespace-pre-line'
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              ease: "easeOut",
              delay: 0.3
            }}
          >
            Our activities are conducted privately and relationships are developed through trusted
            networks and direct introductions.
          </motion.p>
          <motion.div
            className={`mt-[25px] ${polly.className}`}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.8,
              ease: "easeOut",
              delay: 0.5
            }}
          >
            <h2 className="text-[#D0B897] uppercase font-[300] lg:text-[22px] text-[20px] tracking-[1px] [word-spacing:-0.2em] lg:[word-spacing:normal]">
              Investment Philosophy
            </h2>
            <ul className="mt-[12px] text-[#D0B897] lg:text-[17px] text-[15px] space-y-[6px] list-none [word-spacing:-0.2em] lg:[word-spacing:normal]">
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Long-term capital orientation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Direct ownership and principal investing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Conservative use of leverage</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Preference for tangible assets and cash-flowing businesses</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Selective partnerships with aligned counterparties</span>
              </li>
            </ul>
          </motion.div>
        </div>
        {/* <div className='h-[90px]'></div> */}
      </div>


      <SecondSec />
      {/* <ThirdSec title='for complex requirements' description='Grounded in our open architecture philosophy, Anderson Family Office is perpetually engaged in the pursuit of the finest external specialists available. We engage in collaborative partnerships with an expansive global network of service providers specializing in fiduciary management, legal affairs, custodianship, taxation, real estate, accounting, private equity, and asset management. This network undergoes continual expansion to ensure comprehensive coverage and access to best-in-class expertise.' /> */}
      {/* <ForthSec /> */}
    </>

  )
}

export default Company