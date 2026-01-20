import type { SVGProps } from 'react';

export function ProLinkLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22a10 10 0 0 0-4.47-8.47" />
      <path d="M12 22a10 10 0 0 1-4.47-8.47" />
      <path d="M12 2a10 10 0 0 1 4.47 8.47" />
      <path d="M12 2a10 10 0 0 0 4.47 8.47" />
      <path d="M2 12a10 10 0 0 0 8.47 4.47" />
      <path d="M22 12a10 10 0 0 0-8.47 4.47" />
      <path d="M2 12a10 10 0 0 1 8.47-4.47" />
      <path d="M22 12a10 10 0 0 1-8.47-4.47" />
    </svg>
  );
}
