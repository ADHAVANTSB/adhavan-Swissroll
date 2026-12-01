const ink = "#2F2E41";
const inkSoft = "#3B3A50";
const accent = "#2D46B9";
const accentSoft = "#E7EAF7";
const skin = "#F2B8A2";
const skinShade = "#E3A08A";
const mist = "#F3F4F9";
const paper = "#FFFFFF";
const line = "#D9DCE8";
const yellow = "#F4C95D";

export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 760 600"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M63 187C113 91 247 69 356 108c104 37 241 8 310 97 67 86 30 211-64 258-99 50-238 22-353 44-112 21-210-53-203-158 4-63-14-92 17-162Z"
        fill={mist}
      />

      <ellipse cx="400" cy="520" rx="305" ry="34" fill="#E8EAF2" />

      <rect x="56" y="86" width="438" height="292" rx="20" fill={ink} />
      <path d="M56 138h438v36H56z" fill={inkSoft} />
      <circle cx="86" cy="112" r="5" fill={paper} opacity=".45" />
      <circle cx="105" cy="112" r="5" fill={paper} opacity=".65" />
      <circle cx="124" cy="112" r="5" fill={paper} />
      <rect x="148" y="102" width="232" height="20" rx="10" fill="#252437" />
      <rect x="392" y="102" width="78" height="20" rx="10" fill="#252437" />
      <rect x="78" y="156" width="394" height="204" rx="12" fill="#FAFAFD" />
      <rect x="78" y="156" width="52" height="204" rx="12" fill="#EFF1F8" />
      <rect x="78" y="336" width="394" height="24" rx="12" fill="#EFF1F8" />
      <circle cx="96" cy="178" r="5" fill={accent} />
      <circle cx="96" cy="196" r="5" fill={line} />
      <circle cx="96" cy="214" r="5" fill={line} />
      <circle cx="96" cy="232" r="5" fill={line} />
      <rect x="149" y="178" width="42" height="7" rx="3.5" fill={line} />
      <rect x="201" y="178" width="94" height="7" rx="3.5" fill={accent} opacity=".75" />
      <rect x="305" y="178" width="62" height="7" rx="3.5" fill={line} />
      <rect x="149" y="196" width="26" height="7" rx="3.5" fill={line} />
      <rect x="185" y="196" width="128" height="7" rx="3.5" fill={ink} opacity=".55" />
      <rect x="149" y="214" width="30" height="7" rx="3.5" fill={line} />
      <rect x="189" y="214" width="72" height="7" rx="3.5" fill="#95A0D8" />
      <rect x="271" y="214" width="42" height="7" rx="3.5" fill={line} />
      <rect x="149" y="232" width="22" height="7" rx="3.5" fill={line} />
      <rect x="181" y="232" width="150" height="7" rx="3.5" fill={ink} opacity=".4" />
      <rect x="149" y="250" width="34" height="7" rx="3.5" fill={line} />
      <rect x="193" y="250" width="86" height="7" rx="3.5" fill={accent} opacity=".55" />
      <rect x="149" y="268" width="26" height="7" rx="3.5" fill={line} />
      <rect x="185" y="268" width="112" height="7" rx="3.5" fill={line} />
      <rect x="307" y="268" width="42" height="7" rx="3.5" fill="#95A0D8" />
      <rect x="149" y="286" width="28" height="7" rx="3.5" fill={line} />
      <rect x="187" y="286" width="64" height="7" rx="3.5" fill={ink} opacity=".35" />
      <path
        d="m390 205-16 13 16 13M414 205l16 13-16 13M398 235l10-40"
        stroke={accent}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="104" cy="348" r="4" fill="#7AC7A5" />
      <rect x="116" y="344" width="58" height="8" rx="4" fill={line} />

      <rect x="50" y="412" width="490" height="20" rx="10" fill={ink} />
      <rect x="92" y="432" width="13" height="92" fill={inkSoft} />
      <rect x="484" y="432" width="13" height="92" fill={inkSoft} />

      <rect x="165" y="328" width="190" height="84" rx="8" fill={ink} transform="rotate(-4 165 328)" />
      <rect x="175" y="337" width="170" height="64" rx="4" fill="#FAFAFD" transform="rotate(-4 175 337)" />
      <rect x="188" y="350" width="54" height="6" rx="3" fill={accent} transform="rotate(-4 188 350)" />
      <rect x="188" y="364" width="118" height="6" rx="3" fill={line} transform="rotate(-4 188 364)" />
      <rect x="188" y="378" width="82" height="6" rx="3" fill={line} transform="rotate(-4 188 378)" />
      <path d="M148 414h222l-14 12H162z" fill={inkSoft} />

      <rect x="612" y="284" width="24" height="166" rx="12" fill={ink} />
      <rect x="538" y="424" width="118" height="16" rx="8" fill={ink} />
      <path d="M555 440l-16 72M637 440l16 72" stroke={ink} strokeWidth="9" strokeLinecap="round" />
      <path
        d="M592 420c-6 26 0 44 20 48l18-3"
        stroke={ink}
        strokeWidth="17"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M568 402c-6-34 3-70 30-82 31-13 58 7 60 44l-3 52-84 4z"
        fill={accent}
      />
      <path
        d="M581 326c-24 15-40 38-53 55"
        stroke={accent}
        strokeWidth="18"
        strokeLinecap="round"
      />
      <circle cx="525" cy="383" r="10" fill={skin} />
      <path
        d="M647 338c18 17 18 42-2 56"
        stroke={accent}
        strokeWidth="18"
        strokeLinecap="round"
      />
      <circle cx="646" cy="399" r="9" fill={skin} />
      <circle cx="597" cy="264" r="33" fill={skin} />
      <path
        d="M563 259c-3-29 17-47 43-44 24 3 37 24 28 48-8-15-26-22-44-18-10 2-18 7-27 14Z"
        fill={ink}
      />
      <path d="M571 270c2 9 8 15 15 18" stroke={skinShade} strokeWidth="4" strokeLinecap="round" />
      <circle cx="580" cy="262" r="3" fill={ink} />
      <path d="M589 281c6 3 13 2 18-2" stroke={ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="628" cy="431" r="10" fill={inkSoft} />

      <rect x="520" y="92" width="178" height="120" rx="14" fill={paper} stroke={line} />
      <circle cx="545" cy="118" r="9" fill={accentSoft} />
      <path d="M541 118l3 3 6-7" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="563" y="113" width="92" height="9" rx="4.5" fill={ink} opacity=".8" />
      <rect x="540" y="144" width="62" height="42" rx="5" fill={accentSoft} />
      <rect x="548" y="168" width="10" height="12" rx="2" fill={accent} opacity=".45" />
      <rect x="563" y="158" width="10" height="22" rx="2" fill={accent} opacity=".7" />
      <rect x="578" y="150" width="10" height="30" rx="2" fill={accent} />
      <rect x="615" y="148" width="58" height="6" rx="3" fill={line} />
      <rect x="615" y="162" width="44" height="6" rx="3" fill={line} />
      <rect x="615" y="176" width="52" height="6" rx="3" fill={line} />
      <path d="m452 282 6 24 7-9 12 4z" fill={ink} />

      <path d="M684 430c-15-15-14-38 2-49 3 18 17 25 20 43 3-14 12-23 25-26-3 27-19 50-47 54z" fill={accent} opacity=".85" />
      <path d="M703 448c0-25 3-44 9-63" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M690 470h52l-8 48h-36z" fill={ink} />
      <path d="M696 470h40l-4 12h-32z" fill={inkSoft} />

      <path d="M42 300h18M51 291v18M726 190h14M733 183v14" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <circle cx="710" cy="340" r="6" fill={yellow} />
      <circle cx="454" cy="70" r="5" fill={accent} opacity=".35" />
    </svg>
  );
}

export function AboutArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 480"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M54 171C93 92 197 67 281 103c86 37 197 30 250 103 50 70 23 176-54 213-82 40-192 3-281 30-89 28-171-31-169-117 1-53-8-94 27-161Z"
        fill={mist}
      />
      <ellipse cx="305" cy="432" rx="242" ry="25" fill="#E8EAF2" />

      <rect x="35" y="354" width="520" height="17" rx="8.5" fill={ink} />
      <rect x="68" y="371" width="11" height="70" fill={inkSoft} />
      <rect x="511" y="371" width="11" height="70" fill={inkSoft} />

      <rect x="183" y="189" width="244" height="155" rx="11" fill={ink} />
      <rect x="195" y="201" width="220" height="126" rx="4" fill="#FAFAFD" />
      <rect x="208" y="216" width="62" height="7" rx="3.5" fill={accent} />
      <rect x="208" y="233" width="120" height="6" rx="3" fill={line} />
      <rect x="208" y="247" width="96" height="6" rx="3" fill={line} />
      <rect x="208" y="261" width="132" height="6" rx="3" fill="#A8B2E5" />
      <rect x="208" y="275" width="74" height="6" rx="3" fill={line} />
      <rect x="208" y="289" width="112" height="6" rx="3" fill={line} />
      <path d="m348 216-11 10 11 10M374 216l11 10-11 10M358 244l7-32" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M155 344h298l-16 13H171z" fill={inkSoft} />
      <rect x="278" y="344" width="54" height="10" rx="5" fill={ink} />
      <path d="M282 354h46l-5 16h-36z" fill={ink} />

      <rect x="60" y="305" width="95" height="14" rx="4" fill={accent} />
      <rect x="67" y="291" width="82" height="14" rx="4" fill="#8C99D6" />
      <rect x="73" y="277" width="72" height="14" rx="4" fill={ink} />
      <path d="m70 270 43-22 44 22-44 14z" fill={inkSoft} />
      <path d="M112 255v-13" stroke={yellow} strokeWidth="3" />
      <circle cx="112" cy="239" r="5" fill={yellow} />
      <path d="M157 270v-8" stroke={ink} strokeWidth="4" strokeLinecap="round" />

      <rect x="438" y="289" width="45" height="65" rx="7" fill={accent} />
      <path d="M483 306h12c8 0 8 16 0 16h-12" stroke={accent} strokeWidth="7" fill="none" />
      <path d="M450 272c4-8 0-14 4-22M465 274c4-9 0-14 4-24" stroke={line} strokeWidth="4" strokeLinecap="round" />

      <path d="M524 350c1-32 10-62 12-94" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M536 301c13-8 18-26 7-33-8 12-11 22-7 33ZM534 320c-15-7-31-1-30 10 13 3 22 1 30-10ZM536 280c-9-11-14-26-3-32 7 14 7 23 3 32Z" fill={accent} />
      <path d="M509 354h53l-8 44h-37z" fill={ink} />
      <path d="M515 354h41l-4 11h-33z" fill={inkSoft} />

      <rect x="417" y="57" width="123" height="92" rx="9" fill={paper} stroke={line} />
      <path d="M451 128V94l28-20 28 20v34" stroke={accent} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M467 128V104h23v24" stroke={ink} strokeWidth="5" />
      <rect x="437" y="137" width="83" height="4" rx="2" fill={line} />

      <path d="M75 108c12-22 42-25 56-4 16-10 35 3 31 20H71c-6-6-4-12 4-16Z" fill={paper} stroke={line} />
      <path d="M96 158h22M107 148v21" stroke={accent} strokeWidth="4" strokeLinecap="round" />
      <circle cx="540" cy="191" r="17" fill={paper} stroke={line} />
      <path d="m533 191 5 5 10-11" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="151" cy="208" r="6" fill={accent} opacity=".35" />
      <circle cx="365" cy="81" r="5" fill={yellow} />
    </svg>
  );
}

export function ConnectArt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 580"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M80 150c58-78 174-91 259-51 90 42 213 49 245 138 31 87-34 193-129 228-99 36-231 5-318 42-84 36-160-20-151-111 6-59-6-96 23-166 10-24 43-51 71-80Z"
        fill={mist}
      />
      <ellipse cx="344" cy="543" rx="268" ry="25" fill="#E8EAF2" />

      <g transform="rotate(-4 330 405)">
        <rect x="139" y="337" width="390" height="194" rx="14" fill={accentSoft} stroke={line} />
        <path d="m142 348 190 116c8 5 18 5 26 0l166-116" stroke={accent} strokeWidth="5" strokeLinejoin="round" />
        <path d="m143 518 120-93M527 518l-120-93" stroke={line} strokeWidth="4" />
        <rect x="268" y="464" width="147" height="8" rx="4" fill={accent} opacity=".35" />
        <rect x="295" y="482" width="94" height="7" rx="3.5" fill={accent} opacity=".2" />
      </g>

      <path d="M358 345c-8 20 0 36 15 39" stroke={ink} strokeWidth="16" strokeLinecap="round" />
      <path d="M471 345c8 20 0 36-15 39" stroke={ink} strokeWidth="16" strokeLinecap="round" />
      <ellipse cx="368" cy="392" rx="19" ry="9" fill={ink} />
      <ellipse cx="461" cy="392" rx="19" ry="9" fill={ink} />

      <path d="M360 251c-8-34 4-65 31-77 32-14 65 5 70 40l3 56-92 5z" fill={accent} />
      <path d="M377 182c-22 17-33 37-40 61" stroke={accent} strokeWidth="20" strokeLinecap="round" />
      <path d="M459 192c22 6 37 25 37 49 0 23-7 32-14 40" stroke={accent} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="360" cy="281" r="11" fill={skin} />
      <circle cx="493" cy="286" r="11" fill={skin} />

      <circle cx="414" cy="137" r="47" fill={skin} />
      <path
        d="M367 133c-2-38 22-57 53-54 30 3 46 29 38 61-24-17-57-19-91-7Z"
        fill={ink}
      />
      <circle cx="397" cy="135" r="4" fill={ink} />
      <circle cx="432" cy="135" r="4" fill={ink} />
      <path d="M401 155c8 6 19 6 27 0" stroke={ink} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M453 142c5 4 5 10 0 14" stroke={skinShade} strokeWidth="3" strokeLinecap="round" />

      <rect x="388" y="276" width="84" height="58" rx="6" fill={ink} transform="rotate(-4 388 276)" />
      <rect x="396" y="283" width="68" height="42" rx="3" fill={paper} transform="rotate(-4 396 283)" />
      <rect x="405" y="294" width="36" height="5" rx="2.5" fill={accent} transform="rotate(-4 405 294)" />
      <rect x="405" y="306" width="48" height="5" rx="2.5" fill={line} transform="rotate(-4 405 306)" />
      <path d="M379 336h106l-9 10H388z" fill={inkSoft} />

      <g>
        <rect x="36" y="105" width="207" height="103" rx="18" fill={paper} stroke={line} />
        <path d="M67 208v22l25-22z" fill={paper} stroke={line} />
        <circle cx="65" cy="136" r="11" fill={accent} />
        <path d="M59 136h12M65 130v12" stroke={paper} strokeWidth="2.5" strokeLinecap="round" />
        <rect x="87" y="127" width="112" height="8" rx="4" fill={ink} opacity=".75" />
        <rect x="87" y="143" width="86" height="7" rx="3.5" fill={line} />
        <rect x="56" y="168" width="154" height="18" rx="9" fill={accentSoft} />
        <rect x="66" y="175" width="66" height="5" rx="2.5" fill={accent} opacity=".55" />
      </g>

      <g>
        <rect x="75" y="238" width="160" height="76" rx="16" fill={accent} />
        <path d="M202 314v18l20-18z" fill={accent} />
        <rect x="95" y="257" width="96" height="8" rx="4" fill={paper} opacity=".9" />
        <rect x="95" y="273" width="70" height="7" rx="3.5" fill={paper} opacity=".55" />
        <circle cx="99" cy="294" r="4" fill={paper} />
        <circle cx="114" cy="294" r="4" fill={paper} opacity=".6" />
        <circle cx="129" cy="294" r="4" fill={paper} opacity=".35" />
      </g>

      <path d="M470 62h30v30h-30z" fill={paper} stroke={line} />
      <path d="m478 76 18-15-5 20 7 5-22 10z" fill={accent} />
      <path d="M462 100c-26 11-53 15-83 12" stroke={accent} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M546 200h18M555 191v18" stroke={accent} strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <path d="M558 388c6-10 20-10 25 0 5-10 19-10 25 0 5 9-2 16-12 24l-13 9-13-9c-10-8-18-15-12-24Z" fill={accent} opacity=".18" />
      <circle cx="561" cy="117" r="6" fill={yellow} />
      <circle cx="91" cy="401" r="5" fill={accent} opacity=".4" />
    </svg>
  );
}

const pixelCells = Array.from({ length: 100 }, (_, i) => {
  const x = i % 10;
  const y = Math.floor(i / 10);
  const on = (x * 7 + y * 11 + x * y) % 7 < 3;
  if (!on) return null;
  return {
    x: x * 32 + 12,
    y: y * 32 + 12,
    opacity: 0.18 + ((x * 13 + y * 17) % 6) * 0.11,
  };
});

export function PixelGrid({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 320"
      aria-hidden="true"
      focusable="false"
    >
      {pixelCells.map((cell, i) =>
        cell ? (
          <rect
            key={i}
            x={cell.x}
            y={cell.y}
            width="22"
            height="22"
            rx="2"
            fill={accent}
            opacity={cell.opacity}
          />
        ) : null,
      )}
    </svg>
  );
}
