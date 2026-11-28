declare module 'next' {
  export type Metadata = Record<string, any>;
}

declare module 'next/font/google' {
  export function Plus_Jakarta_Sans(opts?: Record<string, any>): { variable: string; className: string };
  export function JetBrains_Mono(opts?: Record<string, any>): { variable: string; className: string };
  export function Geist(opts?: Record<string, any>): { variable: string; className: string };
  export function Geist_Mono(opts?: Record<string, any>): { variable: string; className: string };
}
