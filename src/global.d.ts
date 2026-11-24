declare module '*.css';

declare module '*.svg?react' {
  import type { FC, SVGProps } from 'react';
  const ReactComponent: FC<SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}

declare module '*?as=*' {
  const src: string;
  export default src;
}

declare module '*.jpg?as=*' {
  const src: string;
  export default src;
}

declare module '*.jpg' { const src: string; export default src; }
declare module '*.jpeg' { const src: string; export default src; }
declare module '*.png' { const src: string; export default src; }
declare module '*.webp' { const src: string; export default src; }
declare module '*.avif' { const src: string; export default src; }

declare module '*?as=webp' { const src: string; export default src; }
declare module '*?as=avif' { const src: string; export default src; }
declare module '*?as=webp-1280' { const src: string; export default src; }
declare module '*?as=webp-1920' { const src: string; export default src; }
declare module '*?as=avif-1280' { const src: string; export default src; }
declare module '*?as=avif-1920' { const src: string; export default src; }

