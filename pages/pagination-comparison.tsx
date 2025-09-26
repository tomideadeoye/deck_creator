import React from 'react';
import { Report } from '../components/reports/Report';
import { Page } from '../components/reports/Page';
import { SmartPage } from '../components/reports/SmartPage';

const PaginationComparison = () => {
  const sampleFootnotes = [
    'First footnote for testing purposes.',
    'Second footnote with a longer text to test how the system handles varying footnote lengths.',
    'Third footnote to ensure our pagination system works correctly with multiple footnotes.',
    'Fourth footnote to add more content.',
    'Fifth footnote for additional testing.',
    'World Bank SME Finance. Available at <https://www.worldbank.org/en/topic/smefinance> (Accessed 3 August 2025)',
    'World Finance (n.d.) *Can hybrid finance unburden Africa\'s shaky SME sector?* Available at: <https://www.worldfinance.com/markets/can-hybrid-finance-unburden-africas-shaky-sme-sector> (Accessed 3 August 2025)'
  ];

  const sampleContent = (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-blue-600">Pagination System Comparison</h1>

      <h2 className="text-xl font-semibold mb-3 mt-6 text-blue-500">Introduction</h2>

      <p className="mb-4">
        This page demonstrates the difference between the original pagination system and the new dynamic pagination system. Small and Medium-sized Enterprises (SMEs) form the backbone of economies globally, driving inclusive growth, job creation, poverty reduction, and innovation. Worldwide, SMEs make up around 90% of businesses and contribute over 50% of global GDP. The impact is even more pronounced in Africa, where they represent over 90% of all businesses and provide nearly 80% of total employment.
      </p>

      <p className="mb-4">
        As a dominant force, SMEs are well-positioned to shape environmental, social, and governance (ESG) outcomes through their operations, workforce practices, and governance structures. Although individual SMEs have relatively modest operations, their collective environmental impact is substantial, particularly in terms of cumulative carbon emissions.
      </p>

      <h2 className="text-xl font-semibold mb-3 mt-6 text-blue-500">Detailed Analysis</h2>

      <p className="mb-4">
        From a governance perspective, many SMEs operate informally or semi-formally, with limited or no internal structure to support for decision-making, financial transparency, accountability, or regulatory compliance. This weak governance framework often leads to mismanagement, business fragility, and ultimately financial collapse. Considering that SMEs account for the majority of employment in Nigeria, such failures contribute significantly to rising unemployment and economic instability.
      </p>

      <p className="mb-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      </p>

      <p className="mb-4">
        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
      </p>

      <h2 className="text-xl font-semibold mb-3 mt-6 text-blue-500">Extended Content Section</h2>

      <p className="mb-4">
        Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.
      </p>

      <p className="mb-4">
        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.
      </p>

      <p className="mb-4">
        Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
      </p>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Pagination System Comparison</h1>
      <p className="mb-6">
        This page compares the original pagination system with the new dynamic pagination system.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-center">Original System</h2>
          <div className="border-2 border-red-500 p-4 rounded">
            <Report filename="original-pagination.pdf">
              <Page 
                pageNumber={1} 
                footnotes={sampleFootnotes}
                footnoteStart={1}
              >
                {sampleContent}
              </Page>
            </Report>
          </div>
        </div>
        
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-center">New Dynamic System</h2>
          <div className="border-2 border-green-500 p-4 rounded">
            <Report filename="dynamic-pagination.pdf">
              <SmartPage 
                pageNumber={1} 
                footnotes={sampleFootnotes}
                footnoteStart={1}
              >
                {sampleContent}
              </SmartPage>
            </Report>
          </div>
        </div>
      </div>
      
      <div className="mt-8 bg-blue-50 p-6 rounded">
        <h2 className="text-xl font-semibold mb-3">Key Improvements</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Dynamic footnote height measurement prevents text overlap</li>
          <li>Consistent footnote positioning across all pages</li>
          <li>Automatic adjustment of content padding based on actual footnote heights</li>
          <li>ResizeObserver integration for responsive height calculations</li>
          <li>Maintained PDF compatibility with proper page-break rules</li>
        </ul>
      </div>
    </div>
  );
};

export default PaginationComparison;