"use client";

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
function Intro() {
    return (
        <div className="relative w-full overflow-hidden bg-black">
            {/* Aspect ratio container */}
            <div className="relative w-full"> {/* 16:9 aspect ratio */}

                <div className=' w-full lg:relative z-10 flex items-start justify-center pb-[150px] lg:px-[25px] px-[35px] gap-2 max-w-[1140px] mx-auto'>
                    <div className='py-[150px] lg:py-0 '>
                        <motion.h1
                            className={`text-[#D0B897] uppercase font-[300] lg:text-[30px] text-[27px] ${polly.className}`}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.25, 0.46, 0.45, 0.94]
                            }}
                        >
                            Anderson Family Office
                        </motion.h1>
                        <motion.h1
                            className={`text-[#D0B897] uppercase mt-[10px] mb-[30px] font-bold lg:text-[20px]  text-[17px] ${polly.className}`}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.8,
                                ease: [0.25, 0.46, 0.45, 0.94]
                            }}
                        >Private Capital. Long-Term Preservation. Discreet Stewardship.</motion.h1>
                        <motion.p
                            className='text-[#D0B897] lg:text-[17px] text-[15px] text-justify mt-[15px] box-border tracking-[1px] leading-[150%] whitespace-pre-line'
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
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
                            className='text-[#D0B897] lg:text-[17px] text-[15px] text-justify mt-[15px] box-border tracking-[1px] leading-[150%] whitespace-pre-line'
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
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
                            className='text-[#D0B897] lg:text-[17px] text-[15px] text-justify mt-[15px] box-border tracking-[1px] leading-[150%] whitespace-pre-line'
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 1,
                                ease: "easeOut",
                                delay: 0.3
                            }}
                        >
                            Our approach is de ned by prudence, discretion, and alignment of interests. We invest
                            our own capital alongside trusted partners and do not offer third-party asset management
                            services.
                        </motion.p>
                        <motion.p
                            className='text-[#D0B897] lg:text-[17px] text-[15px] text-justify mt-[15px] box-border tracking-[1px] leading-[150%] whitespace-pre-line'
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 1,
                                ease: "easeOut",
                                delay: 0.3
                            }}
                        >
                            Anderson Family Office maintains a limited public profile by design. Relationships are
                            developed globally and selectively on a con dential basis.
                        </motion.p>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Intro