import React, { useState, useEffect, useRef } from 'react';

interface DynamicPageProps {
  pageNumber?: number;
  children: React.ReactNode;
  footnotes?: string[];
  footnoteStart?: number;
  useColumns?: boolean;
}

// Helper function to convert footnote text with markdown-style links to HTML
const convertFootnoteToHtml = (text: string): string => {
  // Convert <url> to <a href="url">url</a>
  return text.replace(/<([^>]+)>/g, (match, url) => {
    // Check if it's a URL (starts with http:// or https://)
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">${url}</a>`;
    }
    // If it's not a URL, keep the original format
    return match;
  });
};

export const DynamicPage: React.FC<DynamicPageProps> = ({ 
  pageNumber, 
  children, 
  footnotes, 
  footnoteStart = 1, 
  useColumns = true 
}) => {
  const [contentHeight, setContentHeight] = useState(0);
  const [footnoteHeight, setFootnoteHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const footnoteRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  
  // Page dimensions (A4 at 96 DPI)
  const PAGE_WIDTH = 794;
  const PAGE_HEIGHT = 1123;
  const PAGE_MARGIN = 64;
  const FOOTER_HEIGHT = 48; // Space for page number and margin
  
  // Calculate heights after initial render and when content changes
  useEffect(() => {
    const calculateHeights = () => {
      // Calculate content height
      if (contentRef.current) {
        setContentHeight(contentRef.current.scrollHeight);
      }
      
      // Calculate footnote height
      if (footnoteRef.current) {
        setFootnoteHeight(footnoteRef.current.offsetHeight);
      }
    };
    
    // Initial calculation
    calculateHeights();
    
    // Recalculate if content changes
    const observer = new MutationObserver(calculateHeights);
    if (contentRef.current) {
      observer.observe(contentRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
        characterData: true
      });
    }
    
    return () => observer.disconnect();
  }, [children, footnotes]);

  // Calculate available content height
  const availableContentHeight = PAGE_HEIGHT - (PAGE_MARGIN * 2) - FOOTER_HEIGHT - footnoteHeight;
  
  return (
    <div
      ref={pageRef}
      id={pageNumber ? `page-${pageNumber}` : undefined}
      className="relative bg-white border border-gray-200 mx-auto mb-4 shadow-sm select-text cursor-text"
      style={{
        width: `${PAGE_WIDTH}px`,
        minHeight: `${PAGE_HEIGHT}px`,
        pageBreakAfter: 'always',
        pageBreakInside: 'avoid',
        userSelect: 'text',
        WebkitUserSelect: 'text'
      }}
    >
      {/* Content area with dynamic height calculation */}
      <div
        ref={contentRef}
        style={{
          padding: `${PAGE_MARGIN}px`,
          paddingBottom: `${PAGE_MARGIN + FOOTER_HEIGHT + footnoteHeight}px`,
          minHeight: '100%',
          maxHeight: `${PAGE_HEIGHT - (PAGE_MARGIN * 2)}px`
        }}
        className="flex flex-col"
      >
        <div 
          className={`text-sm leading-relaxed flex-1 ${useColumns ? 'columns-2 gap-8 column-fill-auto' : ''}`}
          style={{
            // This ensures content doesn't overflow into footnote area
            maxHeight: `${availableContentHeight}px`,
            overflow: 'visible'
          }}
        >
          {children}
        </div>
      </div>

      {/* Footnotes section - positioned at bottom with proper spacing */}
      {footnotes && footnotes.length > 0 && (
        <div
          ref={footnoteRef}
          className="absolute left-6 right-6 text-xs text-gray-600 break-words overflow-wrap-anywhere leading-tight"
          style={{
            bottom: `${FOOTER_HEIGHT}px`,
            maxHeight: '180px',
            overflow: 'visible'
          }}
        >
          <div className="border-t border-gray-300 pt-2">
            {footnotes.map((note, index) => (
              <div key={note} className="mb-1 break-words overflow-wrap-anywhere page-break-inside-avoid">
                <sup className="whitespace-nowrap text-[10px]">{index + footnoteStart}</sup>{' '}
                <span
                  className="break-words overflow-wrap-anywhere text-[10px]"
                  dangerouslySetInnerHTML={{ __html: convertFootnoteToHtml(note) }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Page number at bottom center */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-500 z-10">
        {pageNumber}
      </div>
    </div>
  );
};