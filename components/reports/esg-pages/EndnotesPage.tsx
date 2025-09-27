import React from 'react';
import { defaultFootnotes as mainFootnotes } from '../../../data/esgFootnotes';

// Helper function to convert footnote text with markdown-style links to HTML
const convertFootnoteToHtml = (text: string): string => {
  // Convert <url> to <a href="url">url</a>
  return text.replace(/<([^>]+)>/g, (match, url) => {
    // Check if it's a URL (starts with http:// or https://)
    if (url.startsWith('http://') || url.startsWith('https://')) {
      // Truncate long URLs for display
      let displayUrl = url;
      if (url.length > 125) {
        displayUrl = url.substring(0, 47) + '...';
      }
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">${displayUrl}</a>`;
    }
    // If it's not a URL, keep the original format
    return match;
  });
};

interface EndnotesPageProps {
  pageNumber?: number;
  footnoteStart?: number;
  footnoteEnd?: number;
  startFromNote?: number;
  showHeading?: boolean;
}

export const EndnotesPage: React.FC<EndnotesPageProps> = ({ 
  pageNumber = 1,
  footnoteStart = 1,
  footnoteEnd,
  startFromNote = 1,
  showHeading = true
}) => {
  // Determine which footnotes to display on this page
  const startIndex = startFromNote - 1;
  const endIndex = footnoteEnd ? footnoteEnd : mainFootnotes.length;
  const pageFootnotes = mainFootnotes.slice(startIndex, endIndex);
  
  // Calculate the display number for each footnote
  const displayStartNumber = footnoteStart;
  const midpoint = Math.ceil(pageFootnotes.length / 2);
  const leftColumnFootnotes = pageFootnotes.slice(0, midpoint);
  const rightColumnFootnotes = pageFootnotes.slice(midpoint);

  return (
    <div className="relative bg-white border border-gray-200 mx-auto mb-4 shadow-sm w-[794px] h-[1123px] print:w-[794px] print:h-[1123px]">
      {/* Content area */}
      <div className="h-full flex flex-col items-center justify-start p-12 pt-12">
        {showHeading && (
          <h1 className="text-2xl font-bold mb-8 text-blue-600 text-center">Endnotes.</h1>
        )}
        
        <div className="text-[12px] leading-relaxed grid grid-cols-2 gap-12">
          {/* Left Column */}
          <div className="space-y-2">
            {leftColumnFootnotes.map((note, index) => {
              const displayNumber = displayStartNumber + index;
              const actualIndex = startIndex + index;
              return (
                <div key={`endnote-${actualIndex + 1}`}
                     className="mb-2"
                     id={`footnote-${displayNumber}`}>
                  <div className="flex items-baseline">
                    <sup className="whitespace-nowrap text-[9px] mr-1 leading-none">{displayNumber}</sup>
                    <span
                      className="break-words overflow-wrap-anywhere text-[9px] leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: convertFootnoteToHtml(note) }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Right Column */}
          <div className="space-y-2">
            {rightColumnFootnotes.map((note, index) => {
              const displayNumber = displayStartNumber + midpoint + index;
              const actualIndex = startIndex + midpoint + index;
              return (
                <div key={`endnote-${actualIndex + 1}`}
                     className="mb-2"
                     id={`footnote-${displayNumber}`}>
                  <div className="flex items-baseline">
                    <sup className="whitespace-nowrap text-[9px] mr-1 leading-none">{displayNumber}</sup>
                    <span
                      className="break-words overflow-wrap-anywhere text-[9px] leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: convertFootnoteToHtml(note) }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Page number */}
      <div className="absolute bottom-6 mb-6 left-0 right-0 text-center text-sm text-gray-500 z-10">
        {pageNumber}
      </div>
    </div>
  );
};
