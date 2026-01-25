// SVG module declarations
declare module '*.svg' {
  const content: string;
  export default content;
}

// PNG module declarations
declare module '*.png' {
  const content: string;
  export default content;
}

// react-pdf module declaration
declare module 'react-pdf/dist/esm/entry.webpack5' {
  import React from 'react';
  
  interface DocumentProps {
    file: string | { url: string } | { data: any } | { range: any } | null;
    onLoadSuccess?: (pdf: { numPages: number }) => void;
    onLoadError?: (error: Error) => void;
    loading?: React.ReactNode;
    error?: React.ReactNode;
    children?: React.ReactNode;
  }
  
  interface PageProps {
    pageNumber: number;
    width?: number;
    height?: number;
    scale?: number;
    renderTextLayer?: boolean;
    renderAnnotationLayer?: boolean;
  }
  
  export const Document: React.FC<DocumentProps>;
  export const Page: React.FC<PageProps>;
}
