import { useState, useEffect } from 'react';

interface PaginationOptions {
  content: string;
  footnotes?: string[];
  pageWidth?: number;
  pageHeight?: number;
  margin?: number;
  footerHeight?: number;
  columnCount?: number; // Add column count parameter
}

interface PageData {
  content: string;
  hasFootnotes: boolean;
}

export const usePagination = ({
  content,
  footnotes,
  pageWidth = 794,
  pageHeight = 1123,
  margin = 64,
  footerHeight = 24,
  columnCount = 1 // Default to 1 column
}: PaginationOptions) => {
  const [pages, setPages] = useState<PageData[]>([]);
  const [loading, setLoading] = useState(true);
  const footnoteHeightEstimate = 0; // No footnotes in main content
  // Strict A4 compliance - never exceed printable dimensions
  const availableContentHeight = Math.min(
    pageHeight - (margin * 2) - footerHeight - 60, // Conservative height
    900 // Absolute maximum to ensure printability and prevent overflow
  );

  console.log('Pagination setup:', {
    pageHeight,
    margin,
    footerHeight,
    footnoteHeightEstimate,
    availableContentHeight,
    footnotesLength: footnotes?.length || 0,
    columnCount
  });

  // Smart pagination: break content naturally but densely
  const breakContentIntoPages = (content: string): string[] => {
    // Create a temporary element to measure content
    const tempDiv = document.createElement('div');
    tempDiv.style.width = `${pageWidth - (margin * 2)}px`;
    tempDiv.style.fontSize = '14px';
    tempDiv.style.lineHeight = '1.5';
    tempDiv.style.fontFamily = 'system-ui, sans-serif';
    tempDiv.style.position = 'absolute';
    tempDiv.style.top = '-9999px';
    // Add column styling if needed
    if (columnCount > 1) {
      tempDiv.style.columnCount = columnCount.toString();
      tempDiv.style.columnGap = '32px';
    }
    document.body.appendChild(tempDiv);

    try {
      // Adjust available height for columns
      const availableHeight = pageHeight - (margin * 2) - footerHeight - 20;
      const columnAdjustedHeight = columnCount > 1 ? availableHeight : availableHeight;

      // Simple approach: split by major sections but don't over-group
      const sections = content.split(/(?=<h[1-3][^>]*>)/g).filter(s => s.trim());

      const pages: string[] = [];
      let currentPage = '';
      let currentHeight = 0;

      for (const section of sections) {
        tempDiv.innerHTML = currentPage + section;
        const combinedHeight = tempDiv.offsetHeight;

        // More precise page filling with better column awareness
        if (combinedHeight > columnAdjustedHeight * 1.1 && currentPage) {
          // Only break if we're not creating very sparse pages
          pages.push(currentPage);
          currentPage = section;
          tempDiv.innerHTML = currentPage;
          currentHeight = tempDiv.offsetHeight;
        } else {
          // Fill pages densely
          currentPage += section;
          currentHeight = combinedHeight;
        }
      }

      if (currentPage) {
        pages.push(currentPage);
      }

      return pages.length > 0 ? pages : [content];
    } finally {
      document.body.removeChild(tempDiv);
    }
  };

  useEffect(() => {
    if (!content) {
      setPages([]);
      setLoading(false);
      return;
    }

    try {
      // Break content into pages
      const pageContents = breakContentIntoPages(content);
      
      // Create page data objects
      const pageData: PageData[] = pageContents.map((content, index) => ({
        content,
        hasFootnotes: index === pageContents.length - 1 // Only last page has footnotes
      }));

      // Debug logging
      console.log('Pagination Debug:', {
        pageContentsLength: pageContents.length,
        footnotesLength: footnotes?.length || 0,
        pageData: pageData.map((p, i) => ({ index: i, hasFootnotes: p.hasFootnotes }))
      });
      
      setPages(pageData);
    } catch (error) {
      console.error('Error during pagination:', error);
      // Fallback to single page
      setPages([{
        content,
        hasFootnotes: true
      }]);
    }
    
    setLoading(false);
  }, [content, footnotes, pageWidth, pageHeight, margin, footerHeight, columnCount]);

  return {
    pages,
    loading,
    pageDimensions: {
      width: pageWidth,
      height: pageHeight,
      margin,
      footerHeight,
      availableContentHeight
    }
  };
};