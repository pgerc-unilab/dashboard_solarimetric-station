'use client'

import { useEffect, useState } from 'react'

export function LogoSVG() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-20 w-20" />
  }

  return (
    <div className="h-20 w-20 text-foreground">
      <svg
        viewBox="0 0 400 400"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Setor superior esquerdo (azul) */}
        <path
          d="M 100,200 A 100,100 0 0,1 200,100 L 200,200 Z"
          fill="#19b0fb"
        />
        
        {/* Setor superior direito (amarelo) */}
        <path
          d="M 200,100 A 100,100 0 0,1 300,200 L 200,200 Z"
          fill="#f0ae04"
        />
        
        {/* Setor inferior esquerdo (verde) */}
        <path
          d="M 200,200 L 200,300 A 100,100 0 0,1 100,200 Z"
          fill="#48b912"
        />
        
        {/* Engrenagem central - currentColor para mudar com tema */}
        <g fill="currentColor">
          {/* Dentes da engrenagem */}
          <rect x="185" y="120" width="30" height="20" rx="3" />
          <rect x="185" y="260" width="30" height="20" rx="3" />
          <rect x="120" y="185" width="20" height="30" rx="3" />
          <rect x="260" y="185" width="20" height="30" rx="3" />
          
          {/* Dentes diagonais */}
          <rect x="240" y="140" width="25" height="18" rx="3" transform="rotate(45 252 149)" />
          <rect x="135" y="140" width="25" height="18" rx="3" transform="rotate(-45 148 149)" />
          <rect x="240" y="242" width="25" height="18" rx="3" transform="rotate(-45 252 251)" />
          <rect x="135" y="242" width="25" height="18" rx="3" transform="rotate(45 148 251)" />
          
          {/* Corpo da engrenagem */}
          <circle cx="200" cy="200" r="50" />
        </g>
        
        {/* Furo interno da engrenagem */}
        <circle cx="200" cy="200" r="25" fill="#19b0fb" opacity="0.3" />
        
        {/* Icones internos nos setores - currentColor */}
        <g fill="currentColor" opacity="0.9">
          {/* Robo/braço no azul */}
          <circle cx="150" cy="160" r="8" />
          <rect x="145" y="168" width="10" height="15" rx="2" />
          
          {/* Chip no amarelo */}
          <rect x="235" y="145" width="20" height="20" rx="2" />
          <rect x="241" y="151" width="8" height="8" rx="1" fill="#f0ae04" />
          
          {/* Raio/energia no verde */}
          <path d="M 155,250 L 145,265 L 152,265 L 148,280 L 160,262 L 153,262 Z" />
        </g>
        
        {/* Texto PGERC */}
        <text 
          x="200" 
          y="340" 
          textAnchor="middle" 
          fill="currentColor" 
          fontSize="32" 
          fontWeight="bold" 
          fontFamily="Arial, sans-serif"
        >
          PGERC
        </text>
      </svg>
    </div>
  )
}
