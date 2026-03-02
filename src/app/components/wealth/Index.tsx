'use client'

import { motion } from 'framer-motion'
import localFont from 'next/font/local'
import Image from 'next/image'
import Footer from '../footer/Footer'
import SectionThird from '../wealth/SectionThird'
import LazyVideo from '../LazyVideo'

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

const services = [
  {
    title: 'Discretionary & Advisory Mandates',
    description:
      'Investment approach starts with us learning what your specific goals and constraints are to make sure that your portfolio’s risk level aligns with your long-term objectives. We will be focused on your portfolio, transparent about decisions.',
    icon: '/globe.svg',
  },
  {
    title: 'Execution Only',
    description:
      'Our specialized expertise in areas like Sustainable & Impact Investing and Diverse Manager Research allows us to create specific mandates for clients who want to make intentional, impactful decisions within their portfolio.',
    icon: '/file.svg',
  },
  {
    title: 'Tailored Custody Solutions',
    description:
      'We build tailored portfolios from the ground up based on each client’s distinct objectives. Every portfolio is designed to realize unique, meaningful outcomes for each client.',
    icon: '/window.svg',
  },
  {
    title: 'Hybrid Credit',
    description:
      'Investment approach starts with us learning what your specific goals and constraints are to make sure that your portfolio’s risk level aligns with your long-term objectives. We will be focused on your portfolio, transparent about decisions.',
    icon: '/globe.svg',
  },
  {
    title: 'Assets Advisory',
    description:
      'Alternative & Private Assets Advisory: In collaboration with our Asset Management team, we provide advisory services for alternative and private assets, ensuring a diversified portfolio that aligns with your long-term goals.',
    icon: '/file.svg',
  },
]

const services2 = [
  {
    title: 'Thorough Analysis',
    description:
      'Our portfolio managers go beyond surface-level assessments, conducting a meticulous examination of your financial landscape. This includes understanding your risk tolerance, investment goals, and the unique circumstances that shape your financial journey.',
    icon: '/globe.svg',
  },
  {
    title: 'Tailored Asset Allocation',
    description:
      'Based on the insights gathered, we propose asset allocation solutions that are custom-tailored to your specific criteria. This ensures that your portfolio is not just an investment strategy but a reflection of your individual financial aspirations.',
    icon: '/file.svg',
  },
  {
    title: 'Client-Centric Solutions:',
    description:
      'We recognize that your financial journey is distinctive. Our commitment to client-centric solutions means that every aspect of our portfolio management services is designed to meet your individual needs and preferences.',
    icon: '/window.svg',
  },
]

const approachItems = [
  {
    title: 'Thorough Analysis',
    description:
      'Our portfolio managers go beyond surface-level assessments, conducting a meticulous examination of your financial landscape. This includes understanding your risk tolerance, investment goals, and the unique circumstances that shape your financial journey.',
  },
  {
    title: 'Tailored Asset Allocation',
    description:
      'Based on the insights gathered, we propose asset allocation solutions that are custom-tailored to your specific criteria. This ensures that your portfolio is not just an investment strategy but a reflection of your individual financial aspirations.',
  },
  {
    title: 'Client-Centric Solutions',
    description:
      'We recognize that your financial journey is distinctive. Our commitment to client-centric solutions means that every aspect of our portfolio management services is designed to meet your individual needs and preferences.',
  },
]

const Index = () => {
  return (
    <div className="w-full bg-black text-[#D0B897]">
      <section className="relative pt-[150px] lg:pt-[250px] lg:min-h-[840px] w-full overflow-hidden flex items-center justify-end bg-black">
        <div className="absolute inset-0">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/reyaal.mp4"
            preload="metadata"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className='absolute inset-0 bg-black/50'></div>
        </div>

        <div className="relative z-10 lg:px-[32px] px-[20px] pb-[37px] mx-auto h-full flex w-full max-w-[1140px] flex-col justify-start">
          <motion.h1
            className={`text-[30px] uppercase mb-[15px] text-[#D0B897] md:text-[30px] font-light [word-spacing:-0.2em] lg:[word-spacing:normal] ${polly.className}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            Investment Activity
          </motion.h1>
          <motion.p
            className="text-[17px] mb-[15px] font-normal"
            initial={{ opacity: 0, y: 350 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
          >
            Anderson Family Office deploys its proprietary capital across a select range of private and
            real-asset opportunities.
          </motion.p>
          <motion.p
            className="text-[17px] mb-[30px] font-normal"
            initial={{ opacity: 0, y: 350 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
          >
            We focus on transactions where we can take a patient, long-term ownership position and
            maintain alignment with operating partners and co-investors.
          </motion.p>
          <motion.div
            className={`my-[25px] ${polly.className}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            <h2 className="text-[#D0B897] uppercase font-[300] lg:text-[22px] text-[20px] [word-spacing:-0.2em] lg:[word-spacing:normal]">
              Typical areas of interest include:
            </h2>
            <ul className="mt-[12px] text-[#D0B897] lg:text-[17px] text-[15px] space-y-[6px] list-none [word-spacing:-0.2em] lg:[word-spacing:normal]">
              <li className="flex items-start gap-2 ">
                <span className="text-[#D0B897]">•</span>
                <span>Private operating businesses</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Real assets and real estate</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Special situations and structured investments</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Go-public opportunities</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#D0B897]">•</span>
                <span>Long-term strategic holdings</span>
              </li>
            </ul>
          </motion.div>
          <motion.p
            className="text-[17px] mb-[15px] font-normal"
            initial={{ opacity: 0, y: 350 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
          >
            Investment activity is conducted on a principal basis only.
          </motion.p>
          <motion.p
            className="text-[17px] mb-[15px] font-normal"
            initial={{ opacity: 0, y: 350 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
          >
            The office does not solicit
            external capital from the public and does not provide investment advisory services.
          </motion.p>
          <motion.p
            className="text-[17px] mb-[15px] font-normal"
            initial={{ opacity: 0, y: 350 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
          >
            All engagements are evaluated on a confidential, relationship-driven basis.
          </motion.p>
          <motion.p
            className="text-[17px] mb-[30px] font-normal"
            initial={{ opacity: 0, y: 350 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.35 }}
          >
          Opportunities are evaluated selectively in alignment with our private office mandate.
          </motion.p>
        </div>
      </section>
      {/* <section className="relative min-h-screen w-full overflow-hidden bg-black">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/Company - anderson.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="relative z-10 text-center mx-auto w-full max-w-[1660px]">
          <div
            className="flex flex-col gap-4"
          >
            <motion.p initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`text-[30px] uppercase mb-[18px] text-[#D0B897] md:text-[30px] font-light ${polly.className}`}>
              Wealthmanagement Services
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
              className="text-[17px] p-[10px] font-normal">
              We create tailored solutions that aim to meet the complex requirements of private clients and family offices, helping their wealth to grow and legacies to continue. We simplify your life by providing comprehensive investment solutions. We believe that asset allocation is the main driver of performance. Broad diversification is key to risk mitigation, helping our clients to build stronger portfolios.
            </motion.p>
          </div>
          <div className="mt-[60px] flex flex-wrap gap-0 items-stretch justify-center max-w-[1140px] mx-auto relative">
            {Array.from({ length: Math.ceil(services.length / 3) - 1 }).map((_, rowIndex) => (
              <div
                key={`divider-row-${rowIndex}`}
                className="absolute left-0 w-full h-[1px] bg-[#FFFFFF30]"
                style={{
                  top: `${100 / Math.ceil(services.length / 3) * (rowIndex + 1)}%`
                }}
              />
            ))}

            {services.map((service, index) => {

              return (
                <div key={service.title} className="relative flex w-full md:w-1/3 lg:w-[366px] max-w-[366px]">
                  {index % 3 !== 0 && (
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[85%] w-[1px] bg-[#FFFFFF30]"></div>
                  )}

                  <div
                    className="flex flex-col items-center justify-center gap-[18px] px-[30px] py-[60px] text-center h-full"

                  >
                    <motion.div
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        ease: 'easeOut',
                        delay: 0.15 + (index * 0.1)
                      }}
                      className="relative h-[284px] w-[284px]"
                    >
                      <Image
                        src="/ball.png"
                        alt=""
                        fill
                        sizes="284px"
                        className="object-cover opacity-75"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        ease: 'easeOut',
                        delay: 0.15 + (index * 0.1)
                      }}
                      className="flex flex-1 flex-col gap-3"
                    >
                      <h3 className={`text-[21px] uppercase font-thin text-[#CBB594] ${polly.className}`}>
                        {service.title}
                      </h3>
                      <p className="text-[16px] tracking-[.1px] font-normal text-[#D0B897]">
                        {service.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>


      </section> */}

      <section className="relative w-full overflow-hidden bg-black">
        {/* Background Image/Video */}
        {/* <div className="absolute hidden lg:block inset-0"> */}
          {/* Choose one option below */}

          {/* Option 1: Video Background (like your example) */}
          <LazyVideo
            className="h-full w-full object-cover"
            src="/bull-w.mp4"
          />
        {/* </div> */}

        {/* Content */}
        {/* <div className="relative z-10 flex min-h-screen items-center"> */}
          {/* <div className="mx-auto w-full flex items-center justify-center lg:py-[300px] py-[150px]">
            <motion.div
              className="flex-1 lg:pl-[95px] lg:pr-[150px] px-[35px]" // Control text width
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            >
              <motion.h2
                className={`text-[30px] font-light uppercase leading-tight ${polly.className}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                A HIGHLY Personalized APPROACH
              </motion.h2>

              <motion.p
                className="mt-[30px] text-[18px] text-[#D0B897]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Redefine wealth management through a commitment to delivering highly personalized portfolio management services. Our approach is centered around gaining a profound understanding of each client’s unique personal and professional parameters.
              </motion.p>
              <motion.p
                className="mt-[30px] text-[18px] text-[#D0B897]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                Our dedicated team of portfolio managers is driven by the belief that one size does not fit all in wealth management. To ensure the utmost alignment with your financial goals, we embark on a comprehensive journey. This begins with an in-depth analysis of your risk profile, investment horizon, and personal circumstances. By delving into the intricacies of your financial landscape, we tailor our strategies to precisely match your criteria.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <button
                  type="button"
                  className="mt-[40px] w-fit border cursor-pointer border-[#D0B897] px-[28px] py-[10px] text-[14px] font-normal uppercase tracking-[2px] text-[#D0B897] transition-all duration-300 hover:text-white hover:border-black"
                >
                  Discover More
                </button>
              </motion.div>
            </motion.div>
            <div className='w-full flex-1 hidden lg:block'></div>
          </div> */}
        {/* </div> */}
      </section>

      {/* <section className="relative min-h-screen w-full overflow-hidden bg-black">
        <div className="absolute inset-0">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/wire.mp4" // Change to your video path
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
        <div className="relative z-10 text-center mx-auto w-full lg:pt-[304px] lg:pb-[380px] pt-[150px] pb-[190px] max-w-[1660px]">
          <div
            className="flex flex-col gap-4"
          >
            <motion.p initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`text-[30px] uppercase text-[#D0B897] md:text-[30px] font-light ${polly.className}`}>
              of our Personalized Approach
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.35 }}
              className="text-[17px] p-[10px] font-normal">
              We create tailored solutions that aim to meet the complex requirements of private clients and family offices, helping their wealth to grow and legacies to continue. We simplify your life by providing comprehensive investment solutions. We believe that asset allocation is the main driver of performance. Broad diversification is key to risk mitigation, helping our clients to build stronger portfolios.
            </motion.p>
          </div>
          <div className="mt-[60px] flex flex-wrap gap-0 items-stretch justify-center max-w-[1140px] mx-auto relative">

            {services2.map((service, index) => {

              return (
                <div key={service.title} className="relative flex w-full md:w-1/3 lg:w-[366px] max-w-[366px]">
                  {index % 3 !== 0 && (
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[100%] w-[1px] bg-[#FFFFFF30]"></div>
                  )}

                  <div
                    className="flex flex-col items-center justify-center gap-[18px] px-[30px] text-center h-full"

                  >
                    <motion.div
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        ease: 'easeOut',
                        delay: 0.15 + (index * 0.1) // Add staggered delay based on index
                      }}
                      className="relative h-[284px] w-[284px]"
                    >
                      <Image
                        src="/ball.png"
                        alt=""
                        fill
                        sizes="284px"
                        className="object-cover opacity-75"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        ease: 'easeOut',
                        delay: 0.15 + (index * 0.1) // Same staggered delay for both divs
                      }}
                      className="flex flex-1 flex-col gap-3"
                    >
                      <h3 className={`text-[21px] uppercase font-thin text-[#CBB594] ${polly.className}`}>
                        {service.title}
                      </h3>
                      <p className="text-[16px] tracking-[.1px] font-normal text-[#D0B897]">
                        {service.description}
                      </p>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

      {/* <SectionThird /> */}

      {/* <div className="relative w-full overflow-hidden bg-black">
        <div className="relative w-full pt-[32.25%] lg:pt-0 lg:min-h-screen">
          <video
            className="relative lg:absolute top-0 left-0 h-full w-full object-cover lg:h-screen"
            src="/Family_Office.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      </div> */}

      {/* <section className="w-full bg-black py-[190px]">
        <div className="mx-auto w-full px-[25px] text-center py-[5%] pl-[2%] pr-[3%]">
          <motion.h2
            className={`text-[30px] text-[#B09371] uppercase font-light md:text-[40px] ${polly.className}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Take your financial strategy to the next level?
          </motion.h2>
          <motion.p
            className="mt-[18px] text-[#B09371] text-[24px] leading-[150%]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          >
            Get in touch today and receive a complimentary consultation.
          </motion.p>
        </div>
      </section> */}
      <Footer />
    </div>
  )
}

export default Index
