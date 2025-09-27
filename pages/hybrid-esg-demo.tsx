import React, { useState } from 'react';
import { usePDF } from 'react-to-pdf';
import { EndnotesPage } from '../components/reports/esg-pages/EndnotesPage';
import { ESGAppendix } from '../components/reports/esg-pages/ESGAppendix';
import { Endpage } from '../components/reports/pages/EndPage';
import { CoverPage } from '../components/reports/esg-pages/CoverPage';
import { TableOfContents } from '../components/reports/esg-pages/TableOfContents';
import { IntroductionPage, IndustrializationPage, GovernancePage, InternalBarriersPage, ExternalBarriersPage, PolicyRoadmapPage } from '../components/reports/esg-pages';
import { Badge } from 'components/ui';

export default function HybridESGDemo() {
  const [pageCount, setPageCount] = useState(6); // Fixed page count for the 6 main content pages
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
        <div className="report-content">
          <CoverPage pageNumber={coverPageNumber} />
          <TableOfContents pageNumber={tocPageNumber} />
          <IntroductionPage
            pageNumber={mainContentStartPage}
            width={794}
            height={1123}
          />
          <IndustrializationPage
            pageNumber={mainContentStartPage + 1}
            width={794}
            height={1123}
          />
          <GovernancePage
            pageNumber={mainContentStartPage + 2}
            width={794}
            height={1123}
          />
          <InternalBarriersPage
            pageNumber={mainContentStartPage + 3}
            width={794}
            height={1123}
          />
          <ExternalBarriersPage
            pageNumber={mainContentStartPage + 4}
            width={794}
            height={1123}
          />
          <PolicyRoadmapPage
            pageNumber={mainContentStartPage + 5}
            width={794}
            height={1123}
          />
          <EndnotesPage pageNumber={endnotesPageNumber} />
          <ESGAppendix pageNumber={appendixPageNumber} />
          <Endpage pageNumber={contactPageNumber} />
        </div>
      </div>
    </div>
  );
}