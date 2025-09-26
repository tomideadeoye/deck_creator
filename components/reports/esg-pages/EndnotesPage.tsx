import React from 'react';
import { defaultFootnotes as mainFootnotes } from './ESGMainContent';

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

interface EndnotesPageProps {
  pageNumber?: number;
}

export const EndnotesPage: React.FC<EndnotesPageProps> = ({ pageNumber = 1 }) => {
  return (
    <div className="relative bg-white border border-gray-200 mx-auto mb-4 shadow-sm"
         style={{
           width: '794px', // A4 width
           height: '1123px', // A4 height
           pageBreakAfter: 'always',
           pageBreakInside: 'avoid',
           overflow: 'hidden' // Prevent content overflow
         }}>
      {/* Content area */}
      <div style={{
             padding: '64px',
             height: '100%', // Changed from minHeight to fixed height
             display: 'flex',
             flexDirection: 'column',
             overflow: 'hidden'
           }}>
        <h1 className="text-2xl font-bold mb-6 text-blue-600 text-center">Endnotes.</h1>
        
        <div className="text-[13px] leading-relaxed flex-1 columns-2 gap-8 column-fill-auto"
             style={{
               // Ensure columns fill evenly
               breakInside: 'avoid',
               pageBreakInside: 'avoid',
               maxHeight: '100%',
               overflow: 'hidden'
             }}>
          {mainFootnotes.map((note, index) => (
            <div key={`endnote-${index + 1}`} className="mb-3 break-inside-avoid-column">
              <div className="flex items-baseline">
                <sup className="whitespace-nowrap text-[10px] mr-2 leading-none">{index + 1}</sup>
                <span
                  className="break-words text-[10px] leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: convertFootnoteToHtml(note) }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Page number */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-500 z-10">
        {pageNumber}
      </div>
    </div>
  );
};