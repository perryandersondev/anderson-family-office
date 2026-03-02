'use client'

import { useEffect, useRef, useState } from 'react'

interface LazyVideoProps {
    src: string
    className?: string
    poster?: string
}

export default function LazyVideo({ src, className, poster }: LazyVideoProps) {
    const videoRef = useRef<HTMLVideoElement>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const video = videoRef.current
        if (!video) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true)
                    observer.disconnect()
                }
            },
            { rootMargin: '200px' }
        )

        observer.observe(video)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (isVisible && videoRef.current) {
            videoRef.current.play().catch(() => {})
        }
    }, [isVisible])

    return (
        <video
            ref={videoRef}
            className={className}
            src={isVisible ? src : undefined}
            poster={poster}
            preload="none"
            autoPlay
            muted
            loop
            playsInline
        />
    )
}
