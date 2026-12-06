import React, { useEffect, useState } from 'react'
import { KhuzamaApp } from './logic/KhuzamaApp.js'

// ارتفاع الشاشة الفعلي بدل 874 الثابت في ملف التصميم
function useViewportHeight() {
  const [h, setH] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 874))
  useEffect(() => {
    const on = () => setH(window.innerHeight)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return h
}

export default function App() {
  const mh = useViewportHeight()
  return <KhuzamaApp mh={mh} />
}
