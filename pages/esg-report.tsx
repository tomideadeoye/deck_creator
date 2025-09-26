import React, { useState, useEffect, useMemo } from 'react';
import { usePDF } from 'react-to-pdf';
import { CoverPage } from '../components/reports/esg-pages/CoverPage';
import { TableOfContents } from '../components/reports/esg-pages/TableOfContents';
import { ESGMainContent } from '../components/reports/esg-pages/ESGMainContent';
import { EndnotesPage } from '../components/reports/esg-pages/EndnotesPage';
import { ESGAppendix } from '../components/reports/esg-pages/ESGAppendix';
import { Endpage } from '../components/reports/pages/EndPage';

export default function ESGReportPage() {
  const { toPDF, targetRef } = usePDF({ filename: 'esg-report.pdf' });
  const [mounted, setMounted] = useState(false);

  // Ensure components are mounted before calculating footnote positions
  useEffect(() => {
    setMounted(true);
  }, []); // Add empty dependency array to run only once

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <button
            onClick={() => toPDF()}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            Download ESG Report PDF
          </button>
        </div>
        <div ref={targetRef}>
          {mounted && (
            <>
              <CoverPage pageNumber={1} />
              <TableOfContents pageNumber={2} />
              <ESGMainContent pageNumber={3} />
              <EndnotesPage pageNumber={4} />
              <Endpage pageNumber={5} />
              <ESGAppendix pageNumber={6} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}