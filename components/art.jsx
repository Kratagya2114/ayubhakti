"use client";

import Image from "next/image";
import { useId } from "react";
import { ING } from "@/lib/utils";
import { LeafIcon, LotusIcon } from "./icons";

const SHAPES = {
  bottle: { body: [40, 54, 120, 176, 22], label: [48, 92, 104, 104] },
  jar: { body: [24, 72, 152, 156, 28], label: [40, 106, 120, 96] },
  dropper: { body: [54, 74, 92, 156, 20], label: [60, 110, 80, 96] },
};

function Cap({ form, color, gold }) {
  if (form === "jar")
    return (
      <>
        <rect x="30" y="40" width="140" height="38" rx="9" fill={gold} />
        <path d="M36 52h128M36 64h128" stroke="#8a6420" strokeWidth="1" opacity=".5" />
      </>
    );
  if (form === "dropper")
    return (
      <>
        <rect x="86" y="6" width="28" height="44" rx="14" fill="#2a1c10" />
        <rect x="76" y="46" width="48" height="30" rx="5" fill={gold} />
      </>
    );
  return (
    <>
      <rect x="70" y="14" width="60" height="32" rx="5" fill={gold} />
      <rect x="78" y="44" width="44" height="12" fill={color} />
    </>
  );
}

/** Shows the product photo when `p.image` is set, otherwise draws a pack (bottle / jar / dropper) in the product's colour. */
export function ProductArt({ p, className = "pa" }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  if (p.image)
    return (
      <Image
        className={className || undefined}
        src={`/products/${p.image}`}
        alt={`${p.name} pack`}
        width={800}
        height={960}
        sizes="(max-width: 700px) 60vw, 360px"
      />
    );
  const form = SHAPES[p.form] ? p.form : "bottle";
  const [bx, by, bw, bh, br] = SHAPES[form].body;
  const [lx, ly, lw, lh] = SHAPES[form].label;
  const c = p.color;
  const fs = Math.min(17, (lw * 1.55) / [...p.sanskritName].length);
  const gd = `gd${uid}`, sh = `sh${uid}`;
  return (
    <svg className={className || undefined} viewBox="0 0 200 240" role="img" aria-label={`${p.name} pack`}>
      <defs>
        <linearGradient id={gd} x1="0" x2="1">
          <stop offset="0" stopColor="#8a6420" />
          <stop offset=".45" stopColor="#e8c26a" />
          <stop offset="1" stopColor="#8a6420" />
        </linearGradient>
        <linearGradient id={sh} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".35" />
          <stop offset=".25" stopColor="#fff" stopOpacity=".22" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".4" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="232" rx={bw / 2} ry="6" fill="#000" opacity=".15" />
      <Cap form={form} color={c} gold={`url(#${gd})`} />
      <rect x={bx} y={by} width={bw} height={bh} rx={br} fill={c} />
      <rect x={bx} y={by} width={bw} height={bh} rx={br} fill={`url(#${sh})`} />
      <rect x={lx} y={ly} width={lw} height={lh} rx="6" fill="#f6ead0" stroke="#b8892b" strokeWidth="2" />
      <rect x={lx + 5} y={ly + 5} width={lw - 10} height={lh - 10} rx="4" fill="none" stroke="#b8892b" strokeWidth=".8" strokeDasharray="3 2" />
      <text x="100" y={ly + 19} textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontSize={lw > 90 ? 9 : 7.5} letterSpacing="2.4" fill={c} fontWeight="700">
        AYUBHAKTI
      </text>
      <g transform={`translate(100 ${ly + lh * 0.4}) scale(.55)`} fill={c} opacity=".85">
        <path d="M0 -16c5 6 6 12 0 20-6-8-5-14 0-20z" />
        <path d="M-14 -6c8 1 12 5 14 10-8 0-12-4-14-10z" />
        <path d="M14 -6c-8 1-12 5-14 10 8 0 12-4 14-10z" />
      </g>
      <text x="100" y={ly + lh * 0.7} textAnchor="middle" fontFamily="Tiro Devanagari Sanskrit, serif" fontSize={fs.toFixed(1)} fill="#2a1c10">
        {p.sanskritName}
      </text>
      <text x="100" y={ly + lh - 11} textAnchor="middle" fontFamily="Mulish, sans-serif" fontSize="6.5" letterSpacing="1" fill="#7d6a52">
        {p.size.toUpperCase()}
      </text>
    </svg>
  );
}

export function Mandala({ stroke = "#b8892b" }) {
  const rot = (n, step) => Array.from({ length: n }, (_, i) => i * step);
  return (
    <svg className="mandala" viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke={stroke} strokeWidth="1" transform="translate(200 200)">
        {[60, 96, 150, 190].map((r) => <circle key={r} r={r} opacity=".45" />)}
        {rot(8, 45).map((a) => <path key={a} d="M0 -20 Q16 -40 0 -60 Q-16 -40 0 -20Z" transform={`rotate(${a})`} />)}
        {rot(16, 22.5).map((a) => <path key={a} d="M0 -60 Q22 -100 0 -150 Q-22 -100 0 -60Z" transform={`rotate(${a})`} opacity=".7" />)}
        {rot(24, 15).map((a) => <path key={a} d="M0 -150 Q12 -170 0 -190 Q-12 -170 0 -150Z" transform={`rotate(${a})`} opacity=".55" />)}
        {rot(48, 7.5).map((a) => <circle key={a} cx="0" cy="-196" r="1.6" fill={stroke} transform={`rotate(${a})`} />)}
      </g>
    </svg>
  );
}

export const Ornament = () => (
  <div className="ornament">
    <LotusIcon />
  </div>
);

export function LeafBadge({ id, size }) {
  const { hue, photo, name } = ING[id];
  const style = { background: hue, color: "#fbf3df" };
  if (size) Object.assign(style, { width: size, height: size });
  if (photo)
    return (
      <span className="ing-leaf photo" style={style}>
        <Image src={`/herbs/${photo.file}`} alt={name} width={320} height={320} sizes="(max-width: 700px) 25vw, 150px" />
      </span>
    );
  return (
    <span className="ing-leaf" style={style}>
      <LeafIcon />
    </span>
  );
}
