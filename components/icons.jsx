/* Line icons used across the store. Each accepts normal SVG props (style, className). */

const Sv = ({ children, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

export const HeartIcon = (p) => (
  <Sv {...p}><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5c-2.2 4.6-9.2 9-9.2 9z" /></Sv>
);
export const ShieldIcon = (p) => (
  <Sv {...p}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /><path d="m9 12 2 2 4-4" /></Sv>
);
export const ScrollIcon = (p) => (
  <Sv {...p}>
    <path d="M8 4h10a2 2 0 0 1 2 2v2h-4" />
    <path d="M16 8v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1h9" />
    <path d="M8 4a2 2 0 0 0-2 2v11" />
    <path d="M9.5 9h3.5M9.5 12.5h3.5" />
  </Sv>
);
export const FlaskIcon = (p) => (
  <Sv {...p}><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3" /><path d="M7.5 15h9" /></Sv>
);
export const LeafIcon = (p) => (
  <Sv {...p}><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" /><path d="M5 19 14 10" /></Sv>
);
export const SealIcon = (p) => (
  <Sv {...p}>
    <path d="M12 2l2.4 2.1 3.1-.4.9 3 2.7 1.6-1 3 1 3-2.7 1.6-.9 3-3.1-.4L12 22l-2.4-2.1-3.1.4-.9-3L2.9 15.7l1-3-1-3 2.7-1.6.9-3 3.1.4z" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </Sv>
);
export const TruckIcon = (p) => (
  <Sv {...p}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.8" /><circle cx="17" cy="18" r="1.8" /></Sv>
);
export const LockIcon = (p) => (
  <Sv {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Sv>
);
export const ReturnIcon = (p) => (
  <Sv {...p}><path d="M4 10h11a5 5 0 0 1 0 10H9" /><path d="m8 6-4 4 4 4" /></Sv>
);
export const ChevIcon = (p) => <Sv {...p}><path d="m6 9 6 6 6-6" /></Sv>;
export const VaidyaIcon = (p) => (
  <Sv {...p}><circle cx="12" cy="7" r="4" /><path d="M5 21a7 7 0 0 1 14 0" /><path d="M12 14v4M10 16h4" /></Sv>
);
export const SearchIcon = (p) => <Sv {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Sv>;
export const UserIcon = (p) => <Sv {...p}><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="8" r="4" /></Sv>;
export const CartIcon = (p) => (
  <Sv {...p}>
    <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
    <circle cx="10" cy="20" r="1.3" />
    <circle cx="17" cy="20" r="1.3" />
  </Sv>
);
export const MenuIcon = (p) => <Sv {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Sv>;
export const CloseIcon = (p) => <Sv {...p}><path d="M6 6l12 12M18 6 6 18" /></Sv>;

export const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
);
export const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
);

export const LotusIcon = () => (
  <svg viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">
    <path d="M32 14c5 7 6 14 0 24-6-10-5-17 0-24z" />
    <path d="M18 24c8 2 13 7 14 14-8 0-13-5-14-14z" opacity=".8" />
    <path d="M46 24c-8 2-13 7-14 14 8 0 13-5 14-14z" opacity=".8" />
    <path d="M12 36c8-1 15 2 20 6-7 3-15 2-20-6z" opacity=".6" />
    <path d="M52 36c-8-1-15 2-20 6 7 3 15 2 20-6z" opacity=".6" />
  </svg>
);

export function LogoMark({ full = true }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke="#d9ab4a" strokeWidth="1.5" />
      <g fill="#d9ab4a">
        <path d="M32 14c5 7 6 14 0 24-6-10-5-17 0-24z" />
        <path d="M18 24c8 2 13 7 14 14-8 0-13-5-14-14z" opacity=".85" />
        <path d="M46 24c-8 2-13 7-14 14 8 0 13-5 14-14z" opacity=".85" />
        {full && <path d="M12 36c8-1 15 2 20 6-7 3-15 2-20-6z" opacity=".65" />}
        {full && <path d="M52 36c-8-1-15 2-20 6 7 3 15 2 20-6z" opacity=".65" />}
      </g>
      {full && <path d="M20 47h24" stroke="#d9ab4a" strokeWidth="1.5" strokeLinecap="round" />}
    </svg>
  );
}
