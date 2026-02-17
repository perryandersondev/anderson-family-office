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
const SecondSec = () => {
  console.log(polly.className);

  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <>


  {/* <div className="relative lg:min-h-screen w-full overflow-hidden bg-black lg:py-[130px] py-[80px] flex flex-col items-center justify-end">
  <video
    className="absolute inset-0 h-full w-full object-cover"
    src="/Company - anderson.mp4"
    autoPlay
    muted
    loop
    playsInline
  />

    <div ref={ref} className='relative z-10 flex  items-center justify-center max-w-[1140px] mx-auto w-full'>
      <div className='flex-1'>
        <motion.h2 
          className={`text-[#D0B897] text-[30px] uppercase font-[300] mb-5 ${polly.className}`}
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{
            duration: 0.7,
            ease: "easeOut",
            delay: 0.2
          }}
        >
          Mission
        </motion.h2>
        
        <motion.div 
          className='text-[#D0B897] flex flex-col gap-[30px] text-[17px] box-border text-justify leading-[170%]'
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 1,
            ease: "easeOut",
            delay: 0.3
          }}
        >
          <p>
          In every family, diverse talents and individual values create a unique tapestry. Our paramount objective is to honor and elevate the distinctive talents of each family member, simultaneously fostering common ground for a seamless transmission of both values and assets to the next generation.
          </p>
          <p>Committed to cultivating a community grounded in shared principles, collective wisdom, and ongoing learning, we provide a space where like-minded individuals converge.</p>
          <p>At the heart of our enterprise lies a personal touch reminiscent of a private office, ensuring that your experience is tailored to your specific needs and aspirations.</p>
          <p>Encompassing principles that contribute to familial harmony and success, we wholeheartedly embrace core values such as integrity and excellence. These values guide our interactions and decisions, establishing a bedrock of trust and accomplishment.</p>
          <p>Our philosophy revolves around the preservation of your wealth and the facilitation of a multigenerational transmission of prosperity. Recognizing the significance of safeguarding your financial legacy, we tirelessly work to ensure its seamless continuity.</p>
          <p>We take pride in our ability to connect high-net-worth individuals globally, fostering relationships through a network of affiliates spanning global</p>
        </motion.div>
      </div>
   
    </div>
</div> */}
<div className='max-w-screen mx-auto'>
  <motion.div
    className='relative w-full max-h-[880px] max-w-screen mx-auto overflow-hidden flex-2'
    animate={isInView ? { opacity: 1, x: 0 } : {}}
    transition={{
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94],
      delay: 0.4
    }}
  >
 <Image
      src="/bull-1.jpg"
      alt="Company mission visual"
   /* Add a border to debug container vs image */
className='h-full w-full object-contain'
      width={1000}
      height={1000}
    />
  </motion.div>
</div>
    </>
  
  )
}

export default SecondSec