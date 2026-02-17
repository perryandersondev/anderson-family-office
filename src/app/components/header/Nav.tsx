'use client'
import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { CloseIcon, MailIcon, MenuLinesIcon } from '../Icons'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
const Nav = () => {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [menuButtonRect, setMenuButtonRect] = useState({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0 })
  const menuButtonRef = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const syncMenuButtonRect = () => {
    const rect = menuButtonRef.current?.getBoundingClientRect()
    if (!rect) return
    setMenuButtonRect({
      top: rect.top,
      left: rect.left,
      right: rect.right,
      bottom: rect.bottom,
      width: rect.width,
      height: rect.height,
      x: rect.x,
      y: rect.y,
    })
  }

  useEffect(() => {
    if (!showMenu) return
    const handleResize = () => syncMenuButtonRect()
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [showMenu])
  return (
    <>
      <div
        className={`fixed top-0 left-0 overflow-auto right-0 w-full px-2 lg:px-0 transition-all duration-300
          ${showMenu ? 'z-50' : 'z-110'}
          ${isScrolled ? 'bg-black/80' : 'bg-black/80 lg:bg-transparent'}
        `}
      >
        <div className={`flex items-center justify-between py-[10px] max-w-[1140px] mx-auto ${showMenu ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          {/* Logo */}
          <Link href='/' className="p-[10px] self-start lg:self-center transition-all duration-300">
            <Image
              src="/logo.svg"
              alt="logo"
              width={165}
              height={105}
              className={`h-auto transition-all duration-300 
                ${isScrolled 
                  ? 'w-[60px] lg:w-[83px]' 
                  : 'w-[80px] lg:w-[165px]'
                }
              `}
            />
          </Link>

          {/* Right Actions */}
          <div className="flex items-center justify-center gap-[30px] p-[10px]">
            <Link
              href="mailto:office@andersonfamilyoffice.ch"
              className="cursor-pointer"
            >
             <MailIcon
              width={30}
              height={22}
              color="#B09371"
              className="cursor-pointer md:mr-[12px]"
            />
            </Link>

            <button
              type="button"
              onClick={() => {
                syncMenuButtonRect()
                setShowMenu(true)
              }}
              aria-label="Open menu"
              className="cursor-pointer"
              ref={menuButtonRef}
            >
              <MenuLinesIcon width={64} height={38} color="#B09371" />
            </button>
          </div>
        </div>
      </div>

      <div
  className={`fixed top-0 left-0 right-0 overflow-auto z-100 flex h-screen w-screen origin-top transform-gpu items-start
    bg-[linear-gradient(180deg,#444444_0%,#000000_100%)]
    transition-all duration-400 ease-out
    ${showMenu ? 'scale-y-100 opacity-100' : 'scale-y-0 pointer-events-none'}
  `}
  aria-hidden={!showMenu}
>
  {/* Close Button - Responsive positioning */}
  <button
  type="button"
  onClick={() => setShowMenu(false)}
  aria-label="Close menu"
  className="absolute z-110 cursor-pointer"
  style={{ 
    top: menuButtonRect.top || '1.5rem', 
    left: menuButtonRect.left || '1.5rem',
  }}
>
  {/* Remove width/height props, use only Tailwind classes */}
  <CloseIcon 
    className="w-12 h-12"
    color="#B09371" 
  />
</button>
  
  {/* Main Container */}
  <div className="mx-auto w-full max-w-[1140px] h-full flex items-center justify-center px-4 sm:px-6 md:px-8">
    {/* Navigation Links Container */}
    <div className="flex flex-col flex-1 sm:gap-3 md:gap-4 lg:gap-6">
      {/* Home Link */}
      <Link
        onClick={() => setShowMenu(false)}
        href="/"
        className={`
          text-xl          // 20px mobile
          sm:text-2xl      // 24px tablet
          md:text-3xl      // 30px desktop
          lg:text-4xl      // 36px large desktop
          hover:text-[#B09371] 
          hover:translate-x-2     // 8px on mobile
          sm:hover:translate-x-3  // 12px on tablet+
          transition-all 
          duration-300 
          uppercase 
          font-light
          py-2             // Vertical padding
          ${pathname === '/' ? 'text-[#B09371]' : 'text-white'}
        `}
      >
        Home
      </Link>
      
      {/* Divider */}
      <div className="h-[1px] w-full bg-[#B0937154] my-1 sm:my-2" />
      
      {/* Company Link */}
      <Link
        onClick={() => setShowMenu(false)}
        href="/our-office"
        className={`
          text-xl
          sm:text-2xl
          md:text-3xl
          lg:text-4xl
          hover:text-[#B09371] 
          hover:translate-x-2
          sm:hover:translate-x-3
          transition-all  
          duration-300 
          uppercase 
          font-light
          py-2
          ${pathname === '/our-office' ? 'text-[#B09371]' : 'text-white'}
        `}
      >
       Our Office
      </Link>
      
      {/* Divider */}
      <div className="h-[1px] w-full bg-[#B0937154] my-1 sm:my-2" />
      
      {/* Wealth Management Link */}
      <Link
        onClick={() => setShowMenu(false)}
        href="/investments"
        className={`
          text-xl
          sm:text-2xl
          md:text-3xl
          lg:text-4xl
          hover:text-[#B09371] 
          hover:translate-x-2
          sm:hover:translate-x-3
          transition-all 
          duration-300 
          uppercase 
          font-light
          py-2
          ${pathname === '/investments' ? 'text-[#B09371]' : 'text-white'}
        `}
      >
        INVESTMENTS
      </Link>
      
      {/* Divider */}
      <div className="h-[1px] w-full bg-[#B0937154] my-1 sm:my-2" />
      
      {/* Contact Link */}
      <Link
        onClick={() => setShowMenu(false)}
        href="/contact"
        className={`
          text-xl
          sm:text-2xl
          md:text-3xl
          lg:text-4xl
          hover:text-[#B09371] 
          hover:translate-x-2
          sm:hover:translate-x-3
          transition-all 
          duration-300 
          uppercase 
          font-light
          py-2
          ${pathname === '/contact' ? 'text-[#B09371]' : 'text-white'}
        `}
      >
        Contact
      </Link>
      
    </div>
  </div>
</div>
    </>
  )
}

export default Nav
