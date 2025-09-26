import React, { useState, useEffect, useRef } from 'react';

interface PaginatedContentProps {
  content: string;
  footnotes?: string[];
  footnoteStart?: number;
  useColumns?: boolean;
}

export const PaginatedContent: React.FC<PaginatedContentProps> = ({
  content,
  footnotes,
  footnoteStart = 1,
  useColumns = true
}) => {
  const [pages, setPages] = useState<string[]>([content]);
  const contentRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  
  // Page dimensions (A4 at 96 DPI)
  const PAGE_WIDTH = 794;
  const PAGE_HEIGHT = 1123;
  const PAGE_MARGIN = 64;
  const FOOTER_HEIGHT = 48; // Space for page number and margin
  const FOOTNOTE_HEIGHT_ESTIMATE = footnotes ? Math.min(footnotes.length * 16 + 40, 200) : 24;
  
  // Available height for content
  const availableContentHeight = PAGE_HEIGHT - (PAGE_MARGIN * 2) - FOOTER_HEIGHT - FOOTNOTE_HEIGHT_ESTIMATE;
  
  // Split content into pages based on available height
  useEffect(() => {
    if (!contentRef.current || !pageRef.current) return;
    
    // This is a simplified approach - in a real implementation, you would:
    // 1. Render content in a hidden div
    // 2. Measure the height
    // 3. Split content at appropriate breakpoints (paragraphs, sentences)
    // 4. Create multiple pages
    
    // For now, we'll just show the content as is
    setPages([content]);
  }, [content, footnotes]);
  
  return (
    <div ref={pageRef}>
      {pages.map((pageContent, index) => (
        <div
          key={index}
          className="relative bg-white border border-gray-200 mx-auto mb-4 shadow-sm"
          style={{
            width: `${PAGE_WIDTH}px`,
            minHeight: `${PAGE_HEIGHT}px`,
            pageBreakAfter: 'always',
            pageBreakInside: 'avoid'
          }}
        >
          <div
            ref={index === 0 ? contentRef : null}
            style={{
              padding: `${PAGE_MARGIN}px`,
              paddingBottom: `${PAGE_MARGIN + FOOTER_HEIGHT + FOOTNOTE_HEIGHT_ESTIMATE}px`,
              minHeight: '100%'
            }}
            className="flex flex-col"
          >
            <div className={`text-sm leading-relaxed flex-1 ${useColumns ? 'columns-2 gap-8 column-fill-auto' : ''}`}>
              {pageContent}
            </div>
          </div>
          
          {/* Footnotes - only on last page */}
          {index === pages.length - 1 && footnotes && footnotes.length > 0 && (
            <div
              className="absolute left-6 right-6 text-xs text-gray-600 break-words overflow-wrap-anywhere leading-tight"
              style={{
                bottom: `${FOOTER_HEIGHT}px`,
                maxHeight: '180px',
                overflow: 'visible'
              }}
            >
              <div className="border-t border-gray-300 pt-2">
                {footnotes.map((note, idx) => (
                  <div key={note} className="mb-1 break-words overflow-wrap-anywhere page-break-inside-avoid">
                    <sup className="whitespace-nowrap text-[10px]">{idx + footnoteStart}</sup>{' '}
                    <span className="break-words overflow-wrap-anywhere text-[10px]">
                      {note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Page number */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-500 z-10">
            {index + 1}
          </div>
        </div>
      ))}
    </div>
  );
};