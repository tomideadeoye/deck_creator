import React from 'react';
import { Page } from '../Page';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../ui/table';

interface TOCItem {
  title: string;
  page: number;
}

const tableOfContents: TOCItem[] = [
  { title: 'Introduction', page: 3 },
  { title: 'The SME-ESG Finance Gap', page: 4 },
  { title: 'Demand-Side Challenges', page: 5 },
  { title: 'Internal Barriers - Limited Awareness', page: 6 },
  { title: 'Internal Barriers - Poor Reporting Capacity', page: 7 },
  { title: 'Internal Barriers - Limited Staff and Tools', page: 8 },
  { title: 'Internal Barriers - High Uncertainty', page: 9 },
  { title: 'Internal Barriers - Short-term Survival Focus', page: 10 },
  { title: 'External Barriers - Weak ESG Ecosystem', page: 11 },
  { title: 'External Barriers - Sparse Incentives', page: 12 },
  { title: 'External Barriers - Fragmented Information', page: 13 },
  { title: 'Supply-Side Challenges', page: 14 },
  { title: 'Sustainability Risks and Management', page: 15 },
  { title: 'Environmental Risk Drivers', page: 16 },
  { title: 'Social Risk Drivers', page: 17 },
  { title: 'Contact Information', page: 18 },
];

interface TableOfContentsProps {
  pageNumber?: number;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ pageNumber }) => {
  return (
    <Page pageNumber={pageNumber} useColumns={false}>
      <div className="h-full bg-white">
        {/* Header */}
        <div className="text-center pt-16 pb-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-4 tracking-wide">
            TABLE OF CONTENTS
          </h1>
          <div className="w-32 h-1 bg-blue-600 mx-auto mb-8"></div>
        </div>

        {/* Table of Contents */}
        <div className="px-8 pb-16">
          <Table>
            <TableHeader>
              <TableRow className="border-b-2 border-gray-300">
                <TableHead className="text-left font-bold text-gray-800 py-4 text-lg"></TableHead>
                <TableHead className="text-right font-bold text-gray-800 py-4 text-lg w-24"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableOfContents.map((item) => (
                <TableRow key={item.title} className="border-b border-gray-200 hover:bg-gray-50">
                  <TableCell className="py-3 text-gray-700 font-medium">{item.title}</TableCell>
                  <TableCell className="py-3 text-right">
                    <button
                      onClick={() => {
                        const element = document.getElementById(`page-${item.page}`);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                      className="text-blue-600 hover:text-blue-800 font-semibold underline cursor-pointer hover:no-underline transition-colors"
                    >
                      {item.page}
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Footer */}
        <div className="text-center pb-8">
          <p className="text-sm text-gray-400">ESG Finance Research Report</p>
        </div>
      </div>
    </Page>
  );
};