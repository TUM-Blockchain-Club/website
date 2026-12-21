'use client'

import Script from 'next/script'
import { useEffect, useRef } from 'react'
import { YARD_CALENDAR } from '@/content/site'

export function YardCalendar() {
  const { authcode, scriptSrc } = YARD_CALENDAR
  const yardRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = yardRef.current
    if (!host) return

    const applyFix = () => {
      const shadow = host.shadowRoot
      if (!shadow) return false

      if (shadow.querySelector('style[data-yard-text-fix="1"]')) {
        return true
      }

      const style = document.createElement('style')
      style.setAttribute('data-yard-text-fix', '1')
      style.textContent = `
        .yard-event-title,
        .yard-event-title a,
        .yard-shorten-text {
          color: #111 !important;
        }

        .yard-event,
        .yard-event * {
          text-shadow: none !important;
        }
      `

      shadow.appendChild(style)
      return true
    }

    if (applyFix()) return

    let attempts = 0
    const MAX_ATTEMPTS = 50
    const intervalId = window.setInterval(() => {
      attempts++
      if (applyFix() || attempts >= MAX_ATTEMPTS) {
        window.clearInterval(intervalId)
      }
    }, 200)

    return () => window.clearInterval(intervalId)
  }, [authcode])

  return (
    <>
      <Script src={scriptSrc} strategy="lazyOnload" />
      <div
        ref={yardRef}
        key={authcode}
        className="yard"
        data-product="calendar"
        data-authcode={authcode}
        style={{ minHeight: 700 }}
      />
    </>
  )
}
