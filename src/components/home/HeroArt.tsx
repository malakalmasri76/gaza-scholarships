export function HeroArt() {
  return (
    <svg viewBox="0 0 560 400" fill="none" aria-hidden="true" className="h-auto w-full max-w-140">
      <defs>
        <pattern id="hero-grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0v26" stroke="#c9e8b1" strokeOpacity=".12" />
        </pattern>
        <radialGradient id="globe-fill">
          <stop stopColor="#387057" />
          <stop offset="1" stopColor="#214c3d" />
        </radialGradient>
        <clipPath id="globe-clip">
          <circle cx="277" cy="223" r="118" />
        </clipPath>
      </defs>
      <rect x="40" y="20" width="480" height="360" fill="url(#hero-grid)" />
      <circle cx="277" cy="223" r="146" stroke="#b5d4a3" strokeOpacity=".38" strokeDasharray="3 7" />
      <ellipse cx="277" cy="223" rx="206" ry="61" transform="rotate(-25 277 223)" stroke="#b6d38c" strokeOpacity=".65" />
      <circle cx="277" cy="223" r="118" fill="url(#globe-fill)" stroke="#b1d699" strokeWidth="1.5" />
      <g clipPath="url(#globe-clip)" stroke="#9ec68f" strokeOpacity=".65">
        <ellipse cx="277" cy="223" rx="83" ry="118" />
        <ellipse cx="277" cy="223" rx="44" ry="118" />
        <path d="M277 105v236M159 223h236M168 178c60 26 158 26 218 0m-218 90c60-26 158-26 218 0m-189-125c44 20 116 20 160 0m-160 160c44-20 116-20 160 0" />
        <path
          d="m195 181 22-13 23 4 12 12-7 13-17 1-11 17-16-8-12-9 6-17Zm44 44 22 7 13 20-12 21-10 8-4 22-12-7-5-25-12-16 1-21 19-9Zm49-46 25-19 14 7 15-7 32 15 12 20-18 7-11 18-15 2-13 20-12-14-15-4-12-15-14-8 12-22Zm43 77 19-9 23 12 4 13-19 10-25-7-2-19Z"
          fill="#9fc477"
          fillOpacity=".51"
        />
      </g>
      <path d="M464 151c13 28-58 88-161 135S103 354 90 325" stroke="#d8ef9b" strokeWidth="2" />
      <circle cx="105" cy="306" r="5" fill="#e3f4aa" />
      <circle cx="423" cy="210" r="6" fill="#e3f4aa" />
      <circle cx="383" cy="318" r="3" fill="#e3f4aa" />
      <g transform="rotate(-9 274 126)">
        <path d="M221 116h110v47c-23 22-77 26-110 0Z" fill="#8bac6a" stroke="#e4efb5" strokeWidth="2" />
        <path d="m169 113 106-41 106 40-105 47-107-46Z" fill="#ddefa5" stroke="#f0fad4" strokeWidth="2" strokeLinejoin="round" />
        <path d="m275 113 74 18v36" stroke="#365442" strokeWidth="2" />
        <ellipse cx="275" cy="113" rx="6" ry="3.5" fill="#365442" />
        <path d="M349 162c-6 5-7 11-7 19h14c0-8-1-14-7-19Z" fill="#f6d28a" stroke="#f7e5ad" />
      </g>
      <g fill="#dfefa9">
        <path d="M133 83c0 12 5 17 17 17-12 0-17 5-17 17 0-12-5-17-17-17 12 0 17-5 17-17ZM442 93c0 16 6 22 22 22-16 0-22 6-22 22 0-16-6-22-22-22 16 0 22-6 22-22ZM179 316c0 9 4 13 13 13-9 0-13 4-13 13 0-9-4-13-13-13 9 0 13-4 13-13Z" />
        <circle cx="400" cy="72" r="2.5" />
        <circle cx="98" cy="183" r="3" />
        <circle cx="460" cy="262" r="3" />
      </g>
      <g stroke="#aed19c" strokeOpacity=".8">
        <path d="M73 239h16m-8-8v16m364 55h16m-8-8v16M192 60h12m-6-6v12" />
        <circle cx="119" cy="145" r="4" />
        <circle cx="413" cy="283" r="4" />
      </g>
    </svg>
  );
}