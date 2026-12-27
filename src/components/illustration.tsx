import type { ReactNode } from "react";
import type { Scene } from "@/types/food";

/**
 * Drawn stand-ins until there are real photos. The subject sits in the middle
 * of the frame, so it survives being cropped to a wide card or a tall arch.
 */
const SCENES: Record<Scene, { alt: string; background: string; art: ReactNode }> = {
  kachori: {
    alt: "Illustration of pyaaz kachoris on a brass plate",
    background: "#E9B872",
    art: (
      <>
        <Plate fill="#C98B2F" rim="#E2AE52" />
        <Kachori x={160} y={166} />
        <Kachori x={236} y={172} />
        <Kachori x={198} y={140} />
        <circle cx="288" cy="142" r="20" fill="#7A3E12" />
        <circle cx="288" cy="142" r="14" fill="#4F7A34" />
      </>
    ),
  },
  lassi: {
    alt: "Illustration of lassi in clay kulhads",
    background: "#F0CFA6",
    art: (
      <>
        <Table fill="#8A4B25" />
        <Kulhad x={128} y={122} top="#FFF8EA" />
        <Kulhad x={272} y={122} top="#FFF8EA" />
        <Kulhad x={200} y={136} top="#FFF8EA" />
        <g fill="#E07A22">
          <circle cx="192" cy="135" r="2.5" />
          <circle cx="206" cy="138" r="2.5" />
          <circle cx="213" cy="133" r="2" />
        </g>
      </>
    ),
  },
  chaat: {
    alt: "Illustration of chaat in a leaf bowl",
    background: "#DCE5DA",
    art: (
      <>
        <path d="M92 146 Q200 262 308 146 Z" fill="#5B7F3A" />
        <path d="M112 146 Q200 238 288 146" fill="none" stroke="#7FA455" strokeWidth="3" />
        <path d="M200 148 V203 M160 148 L178 192 M240 148 L222 192" stroke="#7FA455" strokeWidth="2" />
        <ellipse cx="200" cy="146" rx="108" ry="20" fill="#47662C" />
        <circle cx="154" cy="134" r="25" fill="#C98B2F" />
        <circle cx="244" cy="134" r="25" fill="#C98B2F" />
        <circle cx="199" cy="124" r="28" fill="#D99A3C" />
        <path d="M140 128 Q170 104 200 118 T260 128 Q240 142 214 133 T140 128" fill="#FFF8EA" />
        <path d="M168 118 Q196 136 232 118" fill="none" stroke="#7A2E12" strokeWidth="5" strokeLinecap="round" />
        <g fill="#B3261E">
          <circle cx="178" cy="110" r="4" />
          <circle cx="206" cy="105" r="4" />
          <circle cx="226" cy="114" r="4" />
          <circle cx="158" cy="122" r="4" />
        </g>
      </>
    ),
  },
  coffee: {
    alt: "Illustration of a cup of coffee beside a pour-over",
    background: "#CFDCCB",
    art: (
      <>
        <Table fill="#6E4A2C" />
        <path d="M112 78 H172 L152 118 H132 Z" fill="#FFF8EA" />
        <path d="M118 88 H166 L151 116 H133 Z" fill="#4A2A16" />
        <path d="M130 118 H154 L176 200 H108 Z" fill="#FFFFFF" opacity="0.75" />
        <path d="M120 156 H164 L176 200 H108 Z" fill="#5A3319" />
        <path d="M210 150 H296 V176 Q296 204 266 204 H240 Q210 204 210 176 Z" fill="#003B1B" />
        <path d="M296 160 Q322 160 318 178 Q314 192 294 188" fill="none" stroke="#003B1B" strokeWidth="8" />
        <ellipse cx="253" cy="150" rx="43" ry="10" fill="#5A3319" />
        <path d="M240 150 Q253 142 266 150 Q253 158 240 150" fill="#E9CFA8" />
        <Steam x={253} y={128} />
      </>
    ),
  },
  ghewar: {
    alt: "Illustration of ghewar, a honeycomb sweet",
    background: "#F2D7B0",
    art: (
      <>
        <Plate fill="#75333E" rim="#8F4654" />
        <ellipse cx="200" cy="164" rx="92" ry="44" fill="#B86A16" />
        <ellipse cx="200" cy="152" rx="92" ry="44" fill="#E59A2E" />
        <g fill="#B86A16">
          {[[-60, 0], [-42, -18], [-42, 18], [-20, -28], [-20, 28], [6, -31], [6, 31], [32, -25], [32, 25], [54, -12], [54, 12]].map(([x, y]) => (
            <ellipse key={`${x},${y}`} cx={200 + x} cy={152 + y} rx="7" ry="4" />
          ))}
        </g>
        <ellipse cx="200" cy="151" rx="40" ry="18" fill="#FFF8EA" />
        <g fill="#5B7F3A">
          <ellipse cx="186" cy="148" rx="5" ry="2.5" />
          <ellipse cx="208" cy="155" rx="5" ry="2.5" />
          <ellipse cx="214" cy="145" rx="5" ry="2.5" />
        </g>
      </>
    ),
  },
  curry: {
    alt: "Illustration of a clay handi of red curry",
    background: "#E8B48C",
    art: (
      <>
        <Table fill="#591D28" />
        <path d="M122 132 Q96 216 160 216 H240 Q304 216 278 132 Z" fill="#7E3D1E" />
        <path d="M112 170 Q200 192 288 170" fill="none" stroke="#A65A30" strokeWidth="4" />
        <ellipse cx="200" cy="130" rx="86" ry="20" fill="#A65A30" />
        <ellipse cx="200" cy="130" rx="73" ry="14" fill="#A8200D" />
        <g fill="#6B1F10">
          <ellipse cx="172" cy="129" rx="17" ry="7" />
          <ellipse cx="222" cy="133" rx="19" ry="7" />
        </g>
        <path d="M196 124 Q206 116 218 122" fill="none" stroke="#5B7F3A" strokeWidth="4" strokeLinecap="round" />
        <Steam x={200} y={104} />
      </>
    ),
  },
  jalebi: {
    alt: "Illustration of jalebis on a steel plate",
    background: "#F4D9A8",
    art: (
      <>
        <Plate fill="#C9CEC8" rim="#E6EAE4" />
        <Jalebi x={156} y={160} />
        <Jalebi x={244} y={160} />
        <Jalebi x={200} y={138} />
      </>
    ),
  },
  chai: {
    alt: "Illustration of masala chai and bun maska",
    background: "#E6D3B3",
    art: (
      <>
        <Table fill="#14532D" />
        <path d="M132 120 H192 L184 206 H140 Z" fill="#FFFFFF" opacity="0.6" />
        <path d="M134 134 H190 L184 206 H140 Z" fill="#B87333" />
        <Steam x={162} y={106} />
        <path d="M214 176 Q214 144 256 144 Q298 144 298 176 Z" fill="#C98B2F" />
        <rect x="212" y="176" width="88" height="9" rx="4" fill="#FFF3C4" />
        <rect x="216" y="185" width="80" height="16" rx="8" fill="#E2AE52" />
      </>
    ),
  },
  haveli: {
    alt: "Illustration of a haveli courtyard at dusk",
    background: "#14532D",
    art: (
      <>
        <circle cx="306" cy="78" r="15" fill="#F6E3B4" />
        <Arches fill="#1F6B3C" glow="#F0A848" />
        <path d="M48 66 Q124 100 200 68 T352 66" fill="none" stroke="#87C695" strokeWidth="1.5" />
        <g fill="#FFD27D">
          {[[72, 75], [110, 82], [150, 80], [200, 68], [250, 60], [300, 60], [334, 64]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" />
          ))}
        </g>
      </>
    ),
  },
  bazaar: {
    alt: "Illustration of Jaipur's pink arches in evening light",
    background: "#F3B98A",
    art: (
      <>
        <circle cx="200" cy="92" r="42" fill="#E07A22" />
        <Arches fill="#C96A58" glow="#7D2F3A" />
      </>
    ),
  },
};

function Plate({ fill, rim }: { fill: string; rim: string }) {
  return (
    <>
      <ellipse cx="200" cy="174" rx="142" ry="66" fill={rim} />
      <ellipse cx="200" cy="170" rx="122" ry="53" fill={fill} />
    </>
  );
}

function Table({ fill }: { fill: string }) {
  return <rect y="194" width="400" height="106" fill={fill} />;
}

function Kachori({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="7" rx="43" ry="26" fill="#9A5A14" />
      <ellipse rx="43" ry="26" fill="#E39A34" />
      <ellipse cx="-8" cy="-7" rx="22" ry="10" fill="#F2B75A" />
      <g fill="#B8701D">
        <circle cx="14" cy="6" r="4" />
        <circle cx="-16" cy="8" r="3" />
        <circle cx="24" cy="-7" r="3" />
      </g>
    </g>
  );
}

function Kulhad({ x, y, top }: { x: number; y: number; top: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-40 0 L-27 86 Q0 96 27 86 L40 0 Z" fill="#B5592C" />
      <path d="M-36 26 Q0 38 36 26 M-32 50 Q0 61 32 50" fill="none" stroke="#8F4220" strokeWidth="3" />
      <ellipse rx="40" ry="13" fill="#CF7240" />
      <ellipse cy="-2" rx="33" ry="10" fill={top} />
    </g>
  );
}

function Jalebi({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1 0.68)`} fill="none" strokeLinecap="round">
      <path d="M0 0 a10 10 0 1 1 -10 10 a21 21 0 1 1 21 20 a31 31 0 1 1 30 -32" stroke="#C25A0A" strokeWidth="13" />
      <path d="M0 -3 a10 10 0 1 1 -10 10 a21 21 0 1 1 21 20 a31 31 0 1 1 30 -32" stroke="#F08A1D" strokeWidth="9" />
    </g>
  );
}

function Steam({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M-14 0 q-8 -11 0 -22 t0 -20 M12 0 q-8 -11 0 -22 t0 -20"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinecap="round"
      opacity="0.7"
    />
  );
}

function Arches({ fill, glow }: { fill: string; glow: string }) {
  return (
    <>
      <rect y="106" width="400" height="194" fill={fill} />
      <rect y="100" width="400" height="8" fill="#FFF8EA" opacity="0.7" />
      {[60, 200, 340].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-46 300 V178 Q-46 146 -22 142 Q-14 124 0 120 Q14 124 22 142 Q46 146 46 178 V300 Z" fill={glow} />
          <path
            d="M-46 300 V178 Q-46 146 -22 142 Q-14 124 0 120 Q14 124 22 142 Q46 146 46 178 V300"
            fill="none"
            stroke="#FFF8EA"
            strokeWidth="3"
            opacity="0.8"
          />
        </g>
      ))}
    </>
  );
}

export function Illustration({ scene, className = "" }: { scene: Scene; className?: string }) {
  const { alt, background, art } = SCENES[scene];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} className={`size-full ${className}`}>
      <rect width="400" height="300" fill={background} />
      {art}
    </svg>
  );
}
