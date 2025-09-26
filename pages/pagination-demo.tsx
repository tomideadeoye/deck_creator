import React from 'react';
import { Report } from '../components/reports/Report';
import { ESGPageTest } from '../components/reports/esg-pages/ESGPageTest';

const PaginationDemo = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Dynamic Pagination Demo</h1>
      <p className="mb-6">
        This page demonstrates the new dynamic pagination system that prevents text overlap with footnotes.
      </p>
      
      <Report filename="pagination-demo.pdf">
        <ESGPageTest />
      </Report>
    </div>
  );
};

export default PaginationDemo;