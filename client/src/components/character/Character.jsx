import { useRef } from 'react';

/* Original characters, drawn in SVG. `look` = {x,y} from -1..1 (cursor direction). */

const PAL = {
  kaze: { skin: '#ffd9bd', shade: '#eec0a0', hair: '#2dd4bf', hairDark: '#14a89a', iris: '#f59e0b', outfit: '#1e2a4a' },
  yoru: { skin: '#fbe6da', shade: '#e8c9ba', hair: '#2f2760', hairDark: '#1a1535', iris: '#b0176e', outfit: '#1b1b2e' },
  hana: { skin: '#ffe0d0', shade: '#f0c2ad', hair: '#f9a8d4', hairDark: '#e879a8', iris: '#7c5cff', outfit: '#7dd8c0' },
};
const INK = '#1b1b2f';

function Eye({ uid, cx, cy, iris, look, shy }) {
  return (
    <g>
      <clipPath id={`${uid}-${cx}`}>
        <ellipse cx={cx} cy={cy} rx="26" ry="30" />
      </clipPath>
      <g className={`eye ${shy ? 'shut' : ''}`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <ellipse cx={cx} cy={cy} rx="26" ry="30" fill="#fff" />
        <g clipPath={`url(#${uid}-${cx})`}>
          <g style={{ transform: `translate(${look.x * 9}px, ${look.y * 7}px)` }} className="iris">
            <circle cx={cx} cy={cy} r="19" fill={iris} />
            <circle cx={cx} cy={cy} r="9" fill="#14141f" />
            <circle cx={cx - 6} cy={cy - 8} r="5.5" fill="#fff" />
            <circle cx={cx + 7} cy={cy + 8} r="2.5" fill="#fff" opacity=".8" />
          </g>
        </g>
        <path d={`M${cx - 30} ${cy - 14} Q${cx} ${cy - 44} ${cx + 30} ${cy - 14}`} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* ----- behind the head ----- */
const BackHair = {
  kaze: (p) => (
    <g>
      <path d="M96 140 L66 74 L128 104 L138 40 L180 84 L200 18 L224 84 L264 40 L274 104 L336 74 L304 140 Z" fill={p.hair} />
      <path d="M150 96 L138 40 L180 84 Z M250 96 L264 40 L224 84 Z" fill={p.hairDark} opacity=".5" />
    </g>
  ),
  yoru: (p) => <path d="M88 160 C66 236 78 330 108 352 L142 304 L258 304 L292 352 C322 330 334 236 312 160 C300 76 100 76 88 160 Z" fill={p.hair} />,
  hana: (p) => (
    <g>
      <path d="M104 118 L92 36 L170 84 Z" fill={p.outfit} />
      <path d="M296 118 L308 36 L230 84 Z" fill={p.outfit} />
      <path d="M110 100 L104 62 L142 88 Z" fill="#ffb6d2" />
      <path d="M290 100 L296 62 L258 88 Z" fill="#ffb6d2" />
      <path d="M90 170 C76 252 90 296 122 304 L278 304 C310 296 324 252 310 170 C300 76 100 76 90 170 Z" fill={p.hair} />
    </g>
  ),
};

/* ----- shoulders / clothes ----- */
const Outfit = {
  kaze: (p) => (
    <g>
      <path d="M60 380 C60 322 112 298 200 298 C288 298 340 322 340 380 Z" fill={p.outfit} />
      <path d="M116 300 Q200 340 284 300 L298 336 Q200 376 102 336 Z" fill="#ff8a3d" />
      <path d="M102 336 Q92 356 108 378 L138 358 Z" fill="#e8702a" />
    </g>
  ),
  yoru: (p) => (
    <g>
      <path d="M60 380 C60 322 112 298 200 298 C288 298 340 322 340 380 Z" fill={p.outfit} />
      <path d="M118 296 L170 302 L178 346 L106 366 Z" fill="#2e2e4d" />
      <path d="M282 296 L230 302 L222 346 L294 366 Z" fill="#2e2e4d" />
      <circle cx="200" cy="332" r="8" fill="#cbd5e1" />
    </g>
  ),
  hana: (p) => (
    <g>
      <path d="M56 380 C56 322 110 296 200 296 C290 296 344 322 344 380 Z" fill={p.outfit} />
      <path d="M100 300 Q200 276 300 300 L312 344 Q200 318 88 344 Z" fill="#5cc2a8" />
      <path d="M182 322 L180 364 M218 322 L220 364" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="180" cy="366" r="5" fill="#fff" />
      <circle cx="220" cy="366" r="5" fill="#fff" />
    </g>
  ),
};

/* ----- hair in front of the face + accessories ----- */
const FrontHair = {
  kaze: (p) => (
    <g>
      <path d="M92 188 C80 92 140 52 200 50 C262 52 320 92 308 188 L292 150 L272 172 L250 140 L226 168 L200 130 L174 168 L150 140 L128 172 L108 150 Z" fill={p.hair} />
      <path d="M132 92 Q164 70 206 68" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="7" strokeLinecap="round" />
      <path d="M96 118 Q200 92 304 118" fill="none" stroke="#2b2b3a" strokeWidth="14" strokeLinecap="round" />
      <circle cx="162" cy="106" r="21" fill="#ffb347" stroke="#2b2b3a" strokeWidth="6" />
      <circle cx="238" cy="106" r="21" fill="#ffb347" stroke="#2b2b3a" strokeWidth="6" />
      <path d="M150 100 Q158 92 168 96" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <path d="M226 100 Q234 92 244 96" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
    </g>
  ),
  yoru: (p) => (
    <g>
      <path d="M90 184 C84 96 140 54 200 52 C262 54 316 96 310 184 C302 146 274 112 244 104 C226 134 176 134 156 104 C126 112 98 146 90 184 Z" fill={p.hair} />
      <path d="M92 168 L84 304 L122 280 L128 176 Z" fill={p.hair} />
      <path d="M308 168 L316 304 L278 280 L272 176 Z" fill={p.hair} />
      <path d="M134 84 Q166 62 206 60" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="7" strokeLinecap="round" />
    </g>
  ),
  hana: (p) => (
    <g>
      <path d="M92 178 C90 92 140 58 200 56 C260 58 310 92 308 178 L296 150 Q278 168 262 148 Q244 168 226 148 Q208 168 200 146 Q192 168 174 148 Q156 168 138 148 Q122 168 104 150 Z" fill={p.hair} />
      <path d="M134 90 Q166 68 206 66" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="7" strokeLinecap="round" />
      <path d="M262 92 l5 12 12 1 -9 8 3 12 -11 -7 -11 7 3 -12 -9 -8 12 -1 z" fill="#ffd54a" stroke="#e0a800" strokeWidth="1.5" />
    </g>
  ),
};

const BROWS = {
  kaze: { l: 'M128 164 L174 156', r: 'M226 156 L272 164' },
  yoru: { l: 'M128 164 L174 166', r: 'M226 166 L272 164' },
  hana: { l: 'M130 166 Q152 152 174 160', r: 'M226 160 Q248 152 270 166' },
};

const MOUTH = {
  kaze: <path d="M176 250 Q200 280 224 250 Z" fill="#7a2438" stroke={INK} strokeWidth="3" strokeLinejoin="round" />,
  yoru: <path d="M184 258 Q200 263 216 258" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />,
  hana: <path d="M182 250 Q200 274 218 250 Z" fill="#7a1f3a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />,
};

export default function Character({ variant = 'kaze', look = { x: 0, y: 0 }, shy = false }) {
  const p = PAL[variant] || PAL.kaze;
  const uid = useRef('c' + Math.random().toString(36).slice(2, 7)).current;
  const brows = BROWS[variant] || BROWS.kaze;

  const head = `translate(${look.x * 5}px, ${look.y * 3}px) rotate(${look.x * 3.5}deg)`;
  const face = `translate(${look.x * 8}px, ${look.y * 5}px)`;
  const back = `translate(${-look.x * 3}px, ${-look.y * 2}px)`;
  const front = `translate(${look.x * 3}px, ${look.y * 2}px)`;

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 380" className="char-svg" role="img" aria-label={`${variant} character`}>
      <g style={{ transform: head, transformOrigin: '200px 300px' }} className="move">
        <g style={{ transform: back }} className="move">{BackHair[variant](p)}</g>
      </g>

      {Outfit[variant](p)}
      <rect x="176" y="256" width="48" height="52" rx="16" fill={p.shade} />

      <g style={{ transform: head, transformOrigin: '200px 300px' }} className="move">
        <circle cx="94" cy="206" r="15" fill={p.skin} />
        <circle cx="306" cy="206" r="15" fill={p.skin} />
        <ellipse cx="200" cy="192" rx="108" ry="98" fill={p.skin} />

        <g style={{ transform: face }} className="move">
          <ellipse cx="132" cy="238" rx="17" ry="9" fill="#ff8fa3" opacity=".45" />
          <ellipse cx="268" cy="238" rx="17" ry="9" fill="#ff8fa3" opacity=".45" />
          <Eye uid={uid} cx={155} cy={204} iris={p.iris} look={look} shy={shy} />
          <Eye uid={uid} cx={245} cy={204} iris={p.iris} look={look} shy={shy} />
          {MOUTH[variant]}
        </g>

        <g style={{ transform: front }} className="move">
          {FrontHair[variant](p)}
          <g fill="none" stroke={p.hairDark} strokeWidth="6" strokeLinecap="round">
            <path d={brows.l} />
            <path d={brows.r} />
          </g>
        </g>
      </g>
    </svg>
  );
}
