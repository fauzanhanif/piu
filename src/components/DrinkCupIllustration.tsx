interface DrinkCupIllustrationProps {
  variant: 'iced-chocolate' | 'sea-salt-chocolate' | 'milky-way-coffee';
  className?: string;
}

export function DrinkCupIllustration({ variant, className = '' }: DrinkCupIllustrationProps) {
  const isSeaSaltChoco = variant === 'sea-salt-chocolate';
  const isCoffee = variant === 'milky-way-coffee';

  const liquidMain = isCoffee ? '#B98C62' : '#532D26';
  const liquidDark = isCoffee ? '#9E7148' : '#3C1E19';
  const topHighlight = isSeaSaltChoco ? '#F4EFE6' : isCoffee ? '#DFC7AA' : '#6A3A31';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#E5CEB8] ${className}`}
      aria-hidden="true"
    >
      {/* Wooden slat backdrop lines + signature pale blue table mat matching Piu Matcha photos */}
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
        {/* Warm wood wall */}
        <rect width="400" height="215" fill="#E3CCB6" />
        <line x1="0" y1="45" x2="400" y2="45" stroke="#D5B99F" strokeWidth="1" />
        <line x1="0" y1="95" x2="400" y2="95" stroke="#D5B99F" strokeWidth="1" />
        <line x1="0" y1="145" x2="400" y2="145" stroke="#D5B99F" strokeWidth="1" />
        <line x1="0" y1="195" x2="400" y2="195" stroke="#D5B99F" strokeWidth="1" />

        {/* Signature powder-blue table surface */}
        <rect y="205" width="400" height="95" fill="#BCD4E0" />
        <ellipse cx="200" cy="245" rx="68" ry="14" fill="#9EB9C7" opacity="0.55" />

        {/* Rounded bottom Piu Matcha cup */}
        <g transform="translate(115, 42)">
          {/* White cup tag sticking out on left */}
          <polygon points="8,76 26,68 28,112 10,115" fill="#F8F7F4" stroke="#E0DDD5" strokeWidth="1" />

          {/* Liquid body */}
          <path
            d="M22 48 L148 48 L142 152 C140 185, 118 202, 85 202 C52 202, 30 185, 28 152 Z"
            fill={liquidMain}
          />
          {/* Subtle lower shade */}
          <path
            d="M29 145 C33 182, 54 200, 85 200 C116 200, 137 182, 141 145 L142 155 C140 186, 118 202, 85 202 C52 202, 30 186, 28 155 Z"
            fill={liquidDark}
          />

          {/* Top foam / cream layer */}
          {isSeaSaltChoco ? (
            <>
              <path
                d="M22 46 Q85 55 148 46 L147 72 Q85 81 23 72 Z"
                fill="#F5F0E7"
              />
              <ellipse cx="85" cy="46" rx="63" ry="13" fill="#FAF7F0" stroke="#DDD6CA" strokeWidth="1" />
              {/* Cocoa dust flecks on sea salt foam */}
              <circle cx="65" cy="45" r="1.3" fill="#5C342B" opacity="0.65" />
              <circle cx="88" cy="48" r="1.5" fill="#5C342B" opacity="0.55" />
              <circle cx="104" cy="43" r="1.2" fill="#5C342B" opacity="0.65" />
              <circle cx="77" cy="42" r="1.1" fill="#5C342B" opacity="0.5" />
            </>
          ) : (
            <>
              <ellipse cx="85" cy="48" rx="63" ry="13" fill={topHighlight} />
              {/* Ice cubes peeking through */}
              <rect
                x="56"
                y="43"
                width="22"
                height="16"
                rx="3"
                transform="rotate(-10 67 51)"
                fill="#FFFFFF"
                opacity="0.28"
              />
              <rect
                x="89"
                y="41"
                width="20"
                height="15"
                rx="3"
                transform="rotate(8 99 48)"
                fill="#FFFFFF"
                opacity="0.25"
              />
            </>
          )}

          {/* Clear cup rim & glossy highlights */}
          <ellipse
            cx="85"
            cy="35"
            rx="68"
            ry="15"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            opacity="0.72"
          />
          <path
            d="M17 36 L27 152 C29 186, 51 203, 85 203 C119 203, 141 186, 143 152 L153 36"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            opacity="0.6"
          />

          {/* Signature Piu Matcha paper sleeve */}
          <path
            d="M23 90 Q85 103 147 90 L144 139 Q85 152 26 139 Z"
            fill="#EFECE5"
            stroke="#DFDCD3"
            strokeWidth="1"
          />

          {/* Mini comic accent left of sleeve */}
          <rect x="31" y="99" width="24" height="27" rx="2" fill="#FAF6ED" stroke="#D3CEC2" strokeWidth="0.7" />
          <circle cx="40" cy="111" r="4" fill="#6D972A" opacity="0.75" />
          <path d="M46 119 Q50 112 52 121" stroke="#E09F3E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* 'piu' + green blob 'matcha' logo on sleeve */}
          <text
            x="64"
            y="123"
            fill="#4A201D"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="700"
            fontSize="12"
          >
            piu
          </text>
          <path
            d="M84 111 C95 107, 118 106, 134 109 C139 111, 139 124, 131 126 C116 128, 96 128, 86 125 C81 123, 81 113, 84 111 Z"
            fill="#6D972A"
          />
          <text
            x="110"
            y="120"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="600"
            fontSize="10.5"
          >
            matcha
          </text>
        </g>
      </svg>
    </div>
  );
}
