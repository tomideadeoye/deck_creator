import React, {  Children, cloneElement, useState, useEffect } from 'react';
import { usePDF } from 'react-to-pdf';

interface ReportProps {
  children: React.ReactNode;
  filename?: string;
}

export const Report: React.FC<ReportProps> = ({ children, filename = 'report.pdf' }) => {
  const { toPDF, targetRef } = usePDF({ filename });
  const [mounted, setMounted] = useState(false);
  const [pageCounts, setPageCounts] = useState<{ [key: number]: number }>({});
  const [childrenWithProps, setChildrenWithProps] = useState<React.ReactNode[]>([]);

  // Ensure components are mounted before calculating footnote positions
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle page count changes from child components
  const handlePageCountChange = (childIndex: number, count: number) => {
    setPageCounts(prev => ({ ...prev, [childIndex]: count }));
  };

  // Calculate footnote starts and page numbers whenever pageCounts changes
  useEffect(() => {
    if (!mounted) return;

    let footnoteCounter = 1;
    let pageCounter = 1;
    const newChildrenWithProps = Children.map(children, (child, index) => {
      if (React.isValidElement(child)) {
        const props: any = {
          pageNumber: pageCounter,
          onPageCountChange: (count: number) => handlePageCountChange(index, count)
        };
        const childProps = (child as any).props;
        const childType = (child as any).type;
        const footnotes = childProps.footnotes || (childType.defaultProps?.footnotes);
        if (footnotes) {
          props.footnoteStart = footnoteCounter;
          footnoteCounter += footnotes.length;
        }

        // For components that render multiple pages, use the reported count
        // For others, assume 1 page initially
        const currentPageCount = pageCounts[index] || 1;
        pageCounter += currentPageCount;

        return cloneElement(child as React.ReactElement<any>, props);
      }
      return child;
    });

    setChildrenWithProps(newChildrenWithProps || []);
  }, [children, mounted, pageCounts]);

  return (
    <div>
      <button
        onClick={() => toPDF()}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Download PDF
      </button>
      <div ref={targetRef}>
        {mounted && childrenWithProps}
      </div>
    </div>
  );
};