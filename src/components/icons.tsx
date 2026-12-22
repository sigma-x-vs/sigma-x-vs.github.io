import type { SVGProps } from "react";

const Icon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props} />
);

export const Copy = () => <Icon><rect x="7" y="7" width="9.5" height="9.5" rx="2" /><path d="M13 4.5A1.5 1.5 0 0 0 11.5 3h-7A1.5 1.5 0 0 0 3 4.5v7A1.5 1.5 0 0 0 4.5 13" /></Icon>;
export const Check = () => <Icon><path d="m4 10.5 4 4 8-9" /></Icon>;
export const Download = () => <Icon><path d="M10 3v9.5m-4-4 4 4 4-4M4 16.5h12" /></Icon>;
export const Outward = () => <Icon width="14" height="14"><path d="M6 14 14 6m-6.5 0H14v6.5" /></Icon>;
export const Down = () => <Icon width="14" height="14"><path d="M10 4v12m-4.5-4.5L10 16l4.5-4.5" /></Icon>;
export const Chevron = () => <Icon width="14" height="14"><path d="m5 8 5 5 5-5" /></Icon>;
export const Search = () => <Icon><circle cx="9" cy="9" r="5.5" /><path d="m13.5 13.5 3.5 3.5" /></Icon>;
export const Replay = () => <Icon width="14" height="14"><path d="M4 10a6 6 0 1 0 1.8-4.3L4 7.5M4 3.5v4h4" /></Icon>;
export const Award = () => <Icon><circle cx="10" cy="7.5" r="4.5" /><path d="m7.5 11.5-1 6 3.5-2 3.5 2-1-6" /></Icon>;
