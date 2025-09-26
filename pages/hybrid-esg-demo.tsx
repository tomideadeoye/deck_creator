import React, { useState } from 'react';
import { usePDF } from 'react-to-pdf';
import { HybridESGMainContent } from '../components/reports/esg-pages/HybridESGMainContent';
import { EndnotesPage } from '../components/reports/esg-pages/EndnotesPage';
import { ESGAppendix } from '../components/reports/esg-pages/ESGAppendix';
import { Endpage } from '../components/reports/pages/EndPage';
import { CoverPage } from '../components/reports/esg-pages/CoverPage';
import { TableOfContents } from '../components/reports/esg-pages/TableOfContents';
import { Badge } from 'components/ui';

export default function HybridESGDemo() {
  const [pageCount, setPageCount] = useState(0);
  const { toPDF, targetRef } = usePDF({ filename: 'esg-report.pdf' });
  
  // Calculate page numbers for each component
  const coverPageNumber = 1;
  const tocPageNumber = 2;
  const mainContentStartPage = 3;
  const endnotesPageNumber = mainContentStartPage + pageCount;
  const appendixPageNumber = endnotesPageNumber + 1;
  const contactPageNumber = appendixPageNumber + 1;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Hybrid ESG Report Demo</h1>
      <div className="mb-4 flex justify-between items-center">
        <Badge>Page count: {pageCount}</Badge>
        <button
          onClick={() => toPDF()}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Download PDF
        </button>
      </div>
      <div 
        ref={targetRef} 
        className="pdf-container"
        style={{ 
          width: '794px',
          margin: '0 auto'
        }}
      >
        <style>
          {`
            /* Ensure all report pages are visible and properly spaced */
            .pdf-container > div > div > div {
              width: 794px !important;
              height: 1123px !important;
              page-break-after: always;
              page-break-inside: avoid;
              margin: 20px auto !important;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1) !important;
              border: 1px solid #e5e7eb !important;
            }
            
            @media print {
              body * {
                visibility: hidden;
              }
              
              .pdf-container,
              .pdf-container * {
                visibility: visible;
              }
              
              .pdf-container {
                position: absolute;
                left: 0;
                top: 0;
                width: 794px;
              }
              
              /* Ensure proper page breaks for print */
              .pdf-container > div > div > div {
                page-break-after: always;
                page-break-inside: avoid;
                box-shadow: none !important;
                border: none !important;
                margin: 0 !important;
              }
            }
          `}
        </style>
        <div className="report-content">
          <CoverPage pageNumber={coverPageNumber} />
          <TableOfContents pageNumber={tocPageNumber} />
          <HybridESGMainContent
            pageNumber={mainContentStartPage}
            onPageCountChange={setPageCount}
          />
          <EndnotesPage pageNumber={endnotesPageNumber} />
          <ESGAppendix pageNumber={appendixPageNumber} />
          <Endpage pageNumber={contactPageNumber} />
        </div>
      </div>
    </div>
  );
}