 'use client'

import { useEffect } from 'react'

export default function ForcePointer() {
  useEffect(() => {
    const id = 'forfeit-force-pointer-style'
    if (document.getElementById(id)) return

    const style = document.createElement('style')
    style.id = id
    // Force pointer on all elements at runtime. Keep this minimal and removable.
    style.innerHTML = `
      * { cursor: pointer !important; }
    `
    document.head.appendChild(style)

    return () => {
      style.remove()
    }
  }, [])

  return null
}

