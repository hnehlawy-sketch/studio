import type { SVGProps } from 'react';

export function AmanAILogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>Aman AI Solutions Logo</title>
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))' }} />
        </linearGradient>
      </defs>
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        fill="url(#logo-gradient)"
        stroke="none"
      />
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        fill="none"
        stroke="hsl(var(--primary-foreground))"
        opacity="0.2"
      />
      <path d="m9.5 13.5 2.5-2.5 2.5 2.5" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" />
      <path d="M12 11v-1" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" />
    </svg>
  );
}
