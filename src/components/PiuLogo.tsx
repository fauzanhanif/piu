interface PiuLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function PiuLogo({ size = 'md' }: PiuLogoProps) {
  const heightClass = size === 'sm' ? 'h-7' : size === 'lg' ? 'h-11' : 'h-8';
  return (
    <svg
      viewBox="0 0 184 44"
      className={`${heightClass} w-auto select-none`}
      aria-label="piu matcha"
      role="img"
    >
      {/* 'piu' in signature deep cocoa maroon */}
      <text
        x="2"
        y="30"
        fill="#4A201D"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="-0.5"
      >
        piu
      </text>
      {/* Signature organic kidney-blob in Piu Matcha green */}
      <path
        d="M52 13 C64 7, 86 11, 108 8 C134 4, 168 2, 177 15 C184 26, 174 39, 152 38 C128 37, 110 34, 88 37 C66 40, 48 36, 46 25 C45 19, 47 15, 52 13 Z"
        fill="#6D972A"
      />
      {/* 'matcha' in crisp white */}
      <text
        x="112"
        y="29"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
        fontWeight="600"
        fontSize="21"
        letterSpacing="-0.4"
      >
        matcha
      </text>
    </svg>
  );
}
