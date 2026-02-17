'use client'
import React from 'react'
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import localFont from 'next/font/local';
import Image from 'next/image';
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
const ThirdSec = ({title, description}: {title: string, description: string}) => {
  console.log(polly.className);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <>


  <div className="relative min-h-screen flex items-center justify-center w-full overflow-hidden bg-black py-[100px]">
  <video
    className="absolute inset-0 h-full w-full object-cover"
    src="/Company - anderson.mp4"
    autoPlay
    muted
    loop
    playsInline
  />

    <div ref={ref} className='relative z-10 text-center flex h-full items-center justify-center w-full'>
      {/* Left column - Mission */}
      <div className='lg:px-[95px] px-[35px] flex-1 text-center'>
        <motion.h2 
          className={`text-[#D0B897] text-[30px] uppercase font-[300] mb-6 ${polly.className}`}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.7,
            ease: "easeOut",
            delay: 0.2
          }}
        >
          {title}
        </motion.h2>
        
        <motion.div 
          className='text-[#D0B897] text-center text-[17px] box-border leading-[150%]'
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 1,
            ease: "easeOut",
            delay: 0.3
          }}
        >
          <p>
          {description}
          </p>
        </motion.div>
      </div>
    </div>
</div>
    </>
  
  )
}

export default ThirdSec