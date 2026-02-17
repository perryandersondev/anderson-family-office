// components/LenisWithGSAP.jsx
'use client'
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export default function LenisWithGSAP({ children }: { children: React.ReactNode }) {
  useEffect(() => {

    const lenis = new Lenis({
      duration: 5.0, // Longer duration for extended glide
     easing: (t) => 1 - Math.pow(1 - t, 13),  // Ease-in-out: slow start, fast middle, slow end
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.2,
      touchInertiaExponent: 45,
    //   wheelMultiplier: 1.0
      touchMultiplier: 1.2,
    })

    // Sync GSAP ScrollTrigger with Lenis
    lenis.on('scroll', ScrollTrigger.update)

    // Add Lenis RAF to GSAP ticker
    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(onTick)

    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
      ScrollTrigger.killAll()
    }
  }, [])

  return <>{children}</>
}