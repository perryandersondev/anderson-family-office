'use client'
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io";
import { motion } from "framer-motion";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full bg-[#111111] text-[#B09371] overflow-hidden">
      <div className="mx-auto max-w-[1140px] pt-[100px] pb-6">
        <motion.div 
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        >
          {/* Logo with fade + upward motion */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Link href='/'>
            <Image
              src="/logo.svg"
              alt="Anderson Family Office"
              width={165}
              height={105}
              className="h-auto w-auto max-w-[190px]"
            /></Link>
          </motion.div>

          {/* Social Icons with fade + upward motion */}
          <motion.div 
            className="flex items-center pb-[50px] mt-[50px] gap-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
           <motion.span initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}>
           <Link
              href="https://www.linkedin.com"
              aria-label="LinkedIn"
              className="transition-colors duration-300 hover:text-[#D2B996]"
              
            >
              <FaLinkedin size={29}/>
            </Link>
           </motion.span>
          </motion.div>
        </motion.div>

        <div>
          {/* Divider line */}
          <motion.div 
            className="h-[1px] mb-[22px] w-full bg-[#AAAAAA52]"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />

          {/* Footer Links with fade animation */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-[30px] font-[400] text-[15px] text-[#D2B996]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.1, delay: 0.3 }}
          >
            <motion.a
              href="/legal-notice"
              className="transition-colors duration-300 hover:text-[#D2B996]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              Legal Notice
            </motion.a>
            <motion.a
              href="/privacy-policy"
              className="transition-colors duration-300 hover:text-[#D2B996]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              Privacy Policy
            </motion.a>
            <motion.a
              href="/copyright"
              className="transition-colors duration-300 hover:text-[#D2B996]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              Copyright
            </motion.a>
          </motion.div>

          {/* Copyright line */}
          <motion.p
            className="mt-[22px] font-[400] text-center text-[15px] text-[#D2B996]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            © {new Date().getFullYear()} Anderson Family Office <br /> Switzerland | Operating Internationally
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;