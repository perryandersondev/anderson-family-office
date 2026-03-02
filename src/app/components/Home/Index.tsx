"use client";
import { useEffect, useState } from "react";
import LogoSvg from "../LogoSvg";
import { motion } from 'framer-motion';
import localFont from 'next/font/local';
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
export default function Index() {
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMotionReady(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="relative w-full overflow-hidden bg-black">
        {/* Aspect ratio container */}
        <div className="relative w-full lg:min-h-screen"> {/* 16:9 aspect ratio */}
          <video
            className="relative mt-[130px] lg:mt-0 lg:absolute top-0 left-0 h-full w-full object-cover lg:h-screen"
            src="/Family_Office.mp4"
            preload="metadata"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className='hidden lg:block absolute inset-0 bg-black/50'></div>
          <div className=' w-full h-full lg:relative z-10 lg:py-0 flex items-center justify-center lg:h-screen lg:px-[25px] px-[16px] gap-2 max-w-[1140px] mx-auto'>
            <div className=''>
              <motion.h1
                className={`text-[#D0B897] uppercase font-[300] lg:text-[45px] text-[24px] sm:text-[27px] [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={motionReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >
                Anderson Family Office
              </motion.h1>
              <motion.h1
                className={`text-[#D0B897] uppercase tracking-[-0.5px] mt-[10px] font-bold lg:text-[20px]  text-[17px] [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={motionReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >Private Capital.</motion.h1>
               <motion.h1
                className={`text-[#D0B897] uppercase mt-[10px] font-bold lg:text-[20px]  text-[17px] [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={motionReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >Long-Term Preservation.</motion.h1>
               <motion.h1
                className={`text-[#D0B897] uppercase mt-[10px] font-bold lg:text-[20px]  text-[17px] [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={motionReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
                transition={{
                  duration: 0.8,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
              >Discreet Stewardship.</motion.h1>
              <motion.p
                className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[15px] box-border  whitespace-pre-line'
                initial={{ opacity: 0, y: 50 }}
                animate={motionReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: 0.3
                }}
              >
                Anderson Family Office is a privately held investment office managing and deploying
                proprietary capital on behalf of the Anderson family.
              </motion.p>
              <motion.p
                className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[15px] box-border  whitespace-pre-line'
                initial={{ opacity: 0, y: 50 }}
                animate={motionReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: 0.3
                }}
              >
                The office operates with a long-term perspective, focusing on disciplined capital
                allocation, direct investments, and strategic partnerships across select sectors and
                geographies.
              </motion.p>
              <motion.p
                className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[15px] box-border  whitespace-pre-line'
                initial={{ opacity: 0, y: 50 }}
                animate={motionReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: 0.3
                }}
              >
                Our office is defined by prudence, discretion, and alignment of interests. We invest
                our own capital alongside trusted partners and do not offer third-party asset management
                services.
              </motion.p>
              <motion.p
                className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[15px] box-border  whitespace-pre-line'
                initial={{ opacity: 0, y: 50 }}
                animate={motionReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: 0.3
                }}
              >
                Anderson Family Office maintains a limited public profile by design.
              </motion.p>
              <motion.p
                className='text-[#D0B897] lg:text-[17px] text-[15px] mt-[15px] box-border  whitespace-pre-line'
                initial={{ opacity: 0, y: 50 }}
                animate={motionReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                  delay: 0.3
                }}
              >
                Relationships are developed globally and selectively on a confidential basis.
              </motion.p>
            </div>
          </div>
        </div>

        <div className="fixed inset-0 z-999 bg-black overlay-fade flex items-center justify-center">
          <LogoSvg />
        </div>




      </div>

      <style jsx global>{`
        @keyframes overlayFadeOut {
          0% {
            opacity: 1;
          }
          66.666% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        .overlay-fade {
          animation: overlayFadeOut 3.2s ease-in-out forwards;
          pointer-events: none;
        }
      `}</style>
    </>

  );
}