import React, { useState, useEffect, useRef } from 'react';
import { usePagination } from './usePagination';

interface AdvancedPaginatedContentProps {
  content?: string;
  children?: React.ReactNode;
  footnotes?: string[];
  footnoteStart?: number;
  useColumns?: boolean;
  pageNumberStart?: number;
  onPageCountChange?: (count: number) => void;
}

interface ReactPaginatedContentProps {
  children: React.ReactNode;
  footnotes?: string[];
  footnoteStart?: number;
  pageNumberStart?: number;
  onPageCountChange?: (count: number) => void;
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

export const AdvancedPaginatedContent: React.FC<AdvancedPaginatedContentProps> = ({
  content,
  children,
  footnotes,
  footnoteStart = 1,
  useColumns = true,
  pageNumberStart = 1,
  onPageCountChange
}) => {
  // Determine if we should use React component pagination or string-based pagination
  const useReactPagination = Boolean(children);
  const contentString = content || '';

  // Always call hooks first, before any conditional returns
  const { pages, loading } = usePagination({
    content: contentString,
    footnotes,
    pageWidth: 794,
    pageHeight: 1123,
    margin: 64,
    footerHeight: 48
  });

  // Notify parent of page count when pages are determined
  useEffect(() => {
    if (!loading && pages.length > 0 && onPageCountChange) {
      onPageCountChange(pages.length);
    }
  }, [loading, pages.length, onPageCountChange]);

  // If children are provided, render them directly (single page) like ReactPaginatedContent
  if (useReactPagination) {
    return (
      <ReactPaginatedContent
        footnotes={footnotes}
        footnoteStart={footnoteStart}
        pageNumberStart={pageNumberStart}
        onPageCountChange={onPageCountChange}
      >
        {children}
      </ReactPaginatedContent>
    );
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  // Page dimensions (A4 at 96 DPI)
  const PAGE_WIDTH = 794;
  const PAGE_HEIGHT = 1123;
  const PAGE_MARGIN = 64;
  const FOOTER_HEIGHT = 24; // Space for page number

  return (
    <div>
      {pages.map((page, index) => (
        <div
          key={`page-${index}-${pageNumberStart}-${page.content.slice(0, 50)}`}
          className="relative bg-white border border-gray-200 mx-auto mb-4 shadow-sm"
          style={{
            width: `${PAGE_WIDTH}px`,
            height: `${PAGE_HEIGHT}px`, // Fixed A4 height
            pageBreakAfter: 'always',
            pageBreakInside: 'avoid',
            overflow: 'hidden' // Prevent content overflow
          }}
        >
          {/* Content area */}
          <div
            style={{
              padding: `${PAGE_MARGIN}px`,
              paddingBottom: `${PAGE_MARGIN + FOOTER_HEIGHT + 24}px`,
              minHeight: '100%',
              maxHeight: '100%', // Prevent content overflow
              overflow: 'hidden' // Prevent content overflow
            }}
            className="flex flex-col"
          >
            <div
              className={`text-[13px] leading-relaxed flex-1 ${useColumns ? 'columns-2 gap-8 column-fill-auto' : ''}`}
              style={{
                maxHeight: '100%',
                overflow: 'hidden' // Prevent content overflow
              }}
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          </div>
          
          {/* Footnotes - only on last page */}
          {page.hasFootnotes && footnotes && footnotes.length > 0 && (
            <div
              className="absolute left-6 right-6 text-xs text-gray-600 break-words overflow-wrap-anywhere leading-tight"
              style={{
                bottom: `${FOOTER_HEIGHT + 12}px`,
                maxHeight: '180px',
                overflow: 'visible'
              }}
            >
              <div className="border-t border-gray-300 pt-2">
                {footnotes.map((note, idx) => (
                  <div key={`${pageNumberStart}-${index}-${idx}`} id={`footnote-${idx + footnoteStart}`} className="mb-1 break-words overflow-wrap-anywhere page-break-inside-avoid">
                    <sup className="whitespace-nowrap text-[10px]">{idx + footnoteStart}</sup>{' '}
                    <span
                      className="break-words overflow-wrap-anywhere text-[10px]"
                      dangerouslySetInnerHTML={{ __html: convertFootnoteToHtml(note) }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Page number */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-500 z-10">
            {pageNumberStart + index}
          </div>
        </div>
      ))}
    </div>
  );
};


// New component for React component pagination
export const ReactPaginatedContent: React.FC<ReactPaginatedContentProps> = ({
  children,
  footnotes,
  footnoteStart = 1,
  pageNumberStart = 1,
  onPageCountChange
}) => {
  const [footnoteHeight, setFootnoteHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const footnoteRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);

  // Page dimensions (A4 at 96 DPI)
  const PAGE_WIDTH = 794;
  const PAGE_HEIGHT = 1123;
  const PAGE_MARGIN = 64;
  const FOOTER_HEIGHT = 24; // Space for page number

  // Notify parent that this renders 1 page
  React.useEffect(() => {
    if (onPageCountChange) {
      onPageCountChange(1);
    }
  }, [onPageCountChange]);

  // Calculate footnote height after initial render
  useEffect(() => {
    const calculateFootnoteHeight = () => {
      if (footnoteRef.current) {
        const height = footnoteRef.current.offsetHeight;
        setFootnoteHeight(height > 0 ? height : 0);
      }
    };

    // Initial calculation
    calculateFootnoteHeight();

    // Set up a ResizeObserver to recalculate when footnote content changes
    if (typeof window !== 'undefined' && 'ResizeObserver' in window) {
      const observer = new ResizeObserver(calculateFootnoteHeight);
      if (footnoteRef.current) {
        observer.observe(footnoteRef.current);
      }
      return () => observer.disconnect();
    }
  }, [footnotes]);

  // Calculate content padding based on footnote height
  const contentBottomPadding = footnoteHeight + FOOTER_HEIGHT + 24; // Extra margin

  return (
    <div
      ref={pageRef}
      id={pageNumberStart ? `page-${pageNumberStart}` : undefined}
      className="relative bg-white border border-gray-200 mx-auto mb-4 shadow-sm page-container"
      style={{
        width: `${PAGE_WIDTH}px`,
        height: `${PAGE_HEIGHT}px`, // Fixed A4 height
        pageBreakAfter: 'always',
        pageBreakInside: 'avoid',
        overflow: 'hidden' // Prevent content overflow
      }}
    >
      {/* Content area with dynamic bottom padding */}
      <div
        ref={contentRef}
        style={{
          padding: `${PAGE_MARGIN}px`,
          paddingBottom: `${contentBottomPadding}px`,
          minHeight: '100%',
          maxHeight: '100%', // Prevent content overflow
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden' // Prevent content overflow
        }}
      >
        <div
          className="text-[13px] leading-relaxed flex-1 columns-2 gap-8 column-fill-auto"
          style={{
            // This ensures content doesn't overflow into footnote area
            marginBottom: `${footnoteHeight + 12}px`, // Extra margin to prevent overlap
            maxHeight: '100%',
            overflow: 'hidden' // Prevent content overflow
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
            bottom: `${FOOTER_HEIGHT + 12}px`, // Above page number with margin
            maxHeight: '180px',
            overflow: 'visible'
          }}
        >
          <div className="border-t border-gray-300 pt-2">
            {footnotes.map((note, index) => (
              <div key={`${pageNumberStart}-${index + footnoteStart}`} id={`footnote-${index + footnoteStart}`} className="mb-1 break-words overflow-wrap-anywhere page-break-inside-avoid">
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
        {pageNumberStart}
      </div>
    </div>
  );
};