/**
 * The cut-away house in HouseBuilder: hand-drawn SVG, no image request.
 * Decorative (aria-hidden): the buttons beside it are the real controls;
 * a click on a room is a shortcut for mouse and touch.
 */
export type RoomId = "film" | "call" | "study" | "phone" | "game" | "cctv";

const ROOMS: Record<Exclude<RoomId, "cctv">, { x: number; y: number; w: number; h: number; light: string; wire: string }> = {
  phone: { x: 164, y: 165, w: 140, h: 140, light: "#ffb08a", wire: "M34 214 Q92 306 150 313 H234 V298" },
  study: { x: 312, y: 165, w: 140, h: 140, light: "#ffd27a", wire: "M34 214 Q92 306 150 313 H382 V298" },
  game: { x: 460, y: 165, w: 136, h: 140, light: "#f08bb8", wire: "M34 214 Q92 306 150 313 H528 V298" },
  film: { x: 164, y: 322, w: 214, h: 148, light: "#ffbf63", wire: "M34 214 Q92 306 150 313 H346 V376" },
  call: { x: 386, y: 322, w: 210, h: 148, light: "#ffdca3", wire: "M34 214 Q92 306 150 313 H526 V380" },
};
const CCTV_WIRE = "M34 214 Q92 306 150 313 H616 V340";

function Person({ x, y, s = 1, skin = "#6b3f2a", top, hair = "crop" }: { x: number; y: number; s?: number; skin?: string; top: string; hair?: "crop" | "afro" | "gele" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-15 0v-17q0-13 15-13t15 13V0z" fill={top} />
      <rect x="-3.5" y="-35" width="7" height="8" fill={skin} />
      {hair === "afro" && <circle cx="0" cy="-45" r="14.5" fill="#1d1210" />}
      <circle cx="0" cy="-42" r="10" fill={skin} />
      {hair === "crop" && <path d="M-10.4-42a10.4 10.4 0 0 1 20.8 0q-3-5-10.4-5t-10.4 5z" fill="#1d1210" />}
      {hair === "afro" && <path d="M-10-44a10 10 0 0 1 20 0q-4-3-10-3t-10 3z" fill="#1d1210" />}
      {hair === "gele" && <path d="M-12-45q-5-15 9-17 16-6 17 8 1 7-3 10-11-5-23-1z" fill="#ff5a1f" />}
    </g>
  );
}

export function HouseScene({ on, onToggle }: { on: RoomId[]; onToggle: (id: RoomId) => void }) {
  const lit = (id: RoomId) => (on.includes(id) ? "" : undefined);

  const contents: Record<keyof typeof ROOMS, React.ReactNode> = {
    phone: (
      <>
        <rect x="180" y="184" width="34" height="42" rx="3" fill="#7a3b55" />
        <path d="M180 212l12-12 10 9 6-5 6 6v16h-34z" fill="#ff8a4c" />
        <rect x="174" y="262" width="118" height="9" rx="3" fill="#8a4a3a" />
        <rect x="174" y="236" width="8" height="66" rx="3" fill="#8a4a3a" />
        <rect x="286" y="262" width="6" height="40" fill="#8a4a3a" />
        <rect x="182" y="250" width="106" height="14" rx="6" fill="#fff3e6" />
        <Person x={222} y={256} top="#c2255c" hair="afro" />
        <path d="M210 256q40-16 74-2v10h-74z" fill="#ff7a2f" />
        <rect className="hb-glow" x="241" y="222" width="9" height="16" rx="2" fill="#fff" />
      </>
    ),
    study: (
      <>
        <g fill="#c2255c"><rect x="396" y="190" width="6" height="22" /><rect x="410" y="188" width="6" height="24" /></g>
        <g fill="#ff7a2f"><rect x="403" y="194" width="6" height="18" /><rect x="417" y="196" width="7" height="16" /></g>
        <rect x="390" y="212" width="46" height="4" fill="#8a4a3a" />
        <Person x={352} y={276} s={0.86} top="#2f7d6d" />
        <rect x="334" y="264" width="98" height="7" rx="2" fill="#8a4a3a" />
        <path d="M342 271v31M424 271v31" stroke="#8a4a3a" strokeWidth="5" />
        <rect x="380" y="239" width="36" height="25" rx="3" fill="#2b1422" />
        <rect className="hb-glow" x="383" y="242" width="30" height="19" rx="1.5" fill="#fff" />
        <path d="M388 255l6-6 5 4 8-8" stroke="#ff5a1f" strokeWidth="2.4" fill="none" />
      </>
    ),
    game: (
      <>
        <rect x="540" y="196" width="46" height="32" rx="3" fill="#2b1422" />
        <rect className="hb-screen" x="543" y="199" width="40" height="26" rx="1.5" fill="#ffd27a" />
        <circle cx="556" cy="212" r="4" fill="#c2255c" /><circle cx="571" cy="209" r="4" fill="#2b1422" />
        <path d="M472 302q-6-36 26-36t32 36z" fill="#7a2a6a" />
        <Person x={500} y={286} top="#ff7a2f" />
        <rect x="508" y="262" width="22" height="11" rx="5.5" fill="#fff" />
        <circle cx="514" cy="267.5" r="2" fill="#2b1422" /><circle cx="524" cy="267.5" r="2" fill="#c2255c" />
      </>
    ),
    film: (
      <>
        <rect x="190" y="340" width="52" height="30" rx="3" fill="#fff3e6" />
        <path d="M190 362q13-14 26-4t26-6v18h-52z" fill="#c2255c" />
        <Person x={204} y={440} top="#1f6f8b" />
        <Person x={240} y={440} top="#fff3e6" hair="gele" />
        <Person x={270} y={440} s={0.74} top="#ffd27a" hair="afro" />
        <rect x="176" y="428" width="116" height="30" rx="9" fill="#c2255c" />
        <rect x="172" y="414" width="15" height="46" rx="7" fill="#a31c4b" /><rect x="282" y="414" width="15" height="46" rx="7" fill="#a31c4b" />
        <rect x="318" y="432" width="54" height="30" rx="3" fill="#8a4a3a" />
        <rect x="314" y="388" width="60" height="40" rx="3" fill="#2b1422" />
        <rect className="hb-screen" x="317" y="391" width="54" height="34" rx="1.5" fill="#fff" />
        <path d="M339 401v14l12-7z" fill="#ff5a1f" />
      </>
    ),
    call: (
      <>
        <path d="M410 340h46v44h-46z" fill="#3b1a4a" /><path d="M433 340v44M410 362h46" stroke="#fff3e6" strokeWidth="3" />
        <Person x={462} y={446} top="#fff" />
        <rect x="430" y="430" width="146" height="8" rx="2" fill="#8a4a3a" />
        <path d="M440 438v32M566 438v32" stroke="#8a4a3a" strokeWidth="6" />
        <rect x="496" y="386" width="60" height="38" rx="3" fill="#2b1422" /><rect x="522" y="424" width="8" height="7" fill="#2b1422" />
        <rect className="hb-glow" x="499" y="389" width="54" height="32" rx="1.5" fill="#ffe9cf" />
        <circle cx="514" cy="403" r="5" fill="#6b3f2a" /><path d="M505 419q9-13 18 0z" fill="#c2255c" />
        <circle cx="539" cy="403" r="5" fill="#8d5a3b" /><path d="M530 419q9-13 18 0z" fill="#2f7d6d" />
        <path d="M584 470v-20" stroke="#8a4a3a" strokeWidth="8" /><path d="M584 452q-16-10-10-28 10 8 10 28 0-22 9-30 6 18-9 30z" fill="#2f7d6d" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 720 520" className="hb-svg" aria-hidden="true" focusable="false">
      <defs><linearGradient id="hb-road" x1="-40" x2="60" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#1c0a20" stopOpacity="0" /><stop offset="1" stopColor="#1c0a20" /></linearGradient></defs>
      {/* sky */}
      <g fill="#fff"><circle cx="90" cy="70" r="1.6" /><circle cx="210" cy="34" r="1.3" /><circle cx="330" cy="58" r="1.6" /><circle cx="520" cy="30" r="1.3" /><circle cx="690" cy="96" r="1.6" /><circle cx="455" cy="70" r="1.2" /></g>
      <circle cx="630" cy="66" r="25" fill="#ffe2b0" />
      {/* street behind */}
      <path d="M0 480v-96h52v-34h58v52h40v78zM600 480V372h44v-30h76v138z" fill="#2a1030" />
      <g fill="#ffbf63" opacity="0.55"><rect x="66" y="366" width="10" height="13" /><rect x="88" y="388" width="10" height="13" /><rect x="14" y="402" width="10" height="13" /><rect x="692" y="360" width="10" height="13" /><rect x="672" y="384" width="10" height="13" /></g>
      {/* water tank */}
      <path d="M648 480V282M690 480V282M648 340l42 40M690 340l-42 40" stroke="#4a2348" strokeWidth="5" />
      <rect x="640" y="236" width="58" height="50" rx="8" fill="#1c0e22" /><path d="M640 252h58M640 268h58" stroke="#4a2348" strokeWidth="3" />
      {/* palm */}
      <g className="hb-palm"><path d="M106 480q-8-92 6-168" stroke="#4a2348" strokeWidth="9" fill="none" /><path d="M112 312q-40-26-62 6 34-12 62-6zM112 312q-24-42-60-26 38 0 60 26zM112 312q0-44 34-48-20 20-34 48zM112 312q26-28 50 0-28-8-50 0zM112 312q-30 6-38 40 16-26 38-40z" fill="#5d2b55" /></g>
      {/* pole */}
      <path d="M34 480V196M20 212h28" stroke="#5d2b55" strokeWidth="7" strokeLinecap="round" />

      {/* house */}
      <path d="M126 156L380 72l254 84z" fill="#c23a1c" /><path d="M126 156L380 72l254 84v9H126z" fill="none" stroke="#ff8a4c" strokeWidth="3" strokeLinejoin="round" />
      <rect x="150" y="156" width="460" height="324" fill="#fff3e6" />
      <rect x="150" y="305" width="460" height="17" fill="#f3d9bd" />
      <path d="M720 480v-84h70v-40h64v66h90v-38h70v96z" fill="#2a1030" /><rect x="-40" y="478" width="1500" height="42" fill="url(#hb-road)" /><path d="M20 500h1440" stroke="#ffbf63" strokeOpacity="0.4" strokeWidth="2.5" strokeDasharray="26 20" />

      {(Object.keys(ROOMS) as (keyof typeof ROOMS)[]).map((id) => {
        const r = ROOMS[id];
        return (
          <g key={id} className="hb-room" data-on={lit(id)} onClick={() => onToggle(id)}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={r.light} />
            <path d={`M${r.x + r.w / 2} ${r.y}v12`} stroke="#5d2b55" strokeWidth="2.5" />
            <path className="hb-beam" d={`M${r.x + r.w / 2 - 9} ${r.y + 19}h18l34 ${r.h - 19}h-86z`} fill="#fff" />
            <path d={`M${r.x + r.w / 2 - 10} ${r.y + 20}q10-15 20 0z`} fill="#ff5a1f" />
            {contents[id]}
            <rect className="hb-dark" x={r.x} y={r.y} width={r.w} height={r.h} fill="#1c0a24" />
          </g>
        );
      })}

      {/* camera on the wall */}
      <g className="hb-room" data-on={lit("cctv")} onClick={() => onToggle("cctv")}>
        <rect x="608" y="326" width="70" height="152" fill="transparent" />
        <path className="hb-cone" d="M632 352l70 126h-88z" fill="#ffd27a" />
        <path d="M610 344h10v8" stroke="#fff3e6" strokeWidth="4" fill="none" /><rect x="614" y="345" width="26" height="13" rx="4" fill="#fff3e6" transform="rotate(24 627 351)" />
        <circle className="hb-rec" cx="618" cy="349" r="2.6" fill="#ff5a1f" />
      </g>

      {/* fibre: one line in, light runs to every room that is on */}
      {(Object.keys(ROOMS) as (keyof typeof ROOMS)[]).map((id) => (
        <g key={id} className="hb-wire" data-on={lit(id)}><path d={ROOMS[id].wire} /><path className="hb-pulse" d={ROOMS[id].wire} /></g>
      ))}
      <g className="hb-wire" data-on={lit("cctv")}><path d={CCTV_WIRE} /><path className="hb-pulse" d={CCTV_WIRE} /></g>
      <circle cx="150" cy="313" r="7" fill="#ff5a1f" stroke="#fff" strokeWidth="2.5" />
    </svg>
  );
}
