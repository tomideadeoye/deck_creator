import React from 'react';
import { ReactPaginatedContent } from '../AdvancedPaginatedContent';
import { AwarenessToActionChasm } from '../../infographics/AwarenessToActionChasm';

interface ESGPage4Props {
  pageNumber?: number;
  footnoteStart?: number;
  footnotes?: string[];
}

const defaultFootnotes = [
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report*. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',
  'IIARD (2025) *Sustainability Reporting and SME Access to Green Finance*, *Journal of Business and African Economy*, 11(5), pp. 27–43. Available at:',
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)'
];

export const ESGPage4: React.FC<ESGPage4Props> = ({ pageNumber, footnoteStart = 1, footnotes = defaultFootnotes }) => {
  const footnoteLink = (num: number) => `#footnote-${num}`;
  const footnoteIndex = (index: number) => footnoteStart + index - 1;

  return (
    <ReactPaginatedContent
      pageNumberStart={pageNumber}
      footnoteStart={footnoteStart}
      footnotes={footnotes}
    >
      <h2 className="text-xl font-semibold mb-3 text-blue-500">DEMAND SIDE</h2>
      
      <p className="mb-4">
        Despite the expanding pool of sustainability-linked capital, Nigerian SMEs remain largely excluded from accessing it, due to persistent demand-side constraints. As global and domestic capital flows increasingly prioritise ESG considerations, SMEs face growing expectations that they are often unprepared to meet.
      </p>
      
      <p className="mb-4">
        This exclusion chiefly stems from structural and institutional challenges within the SME segment itself. These demand-side barriers can be grouped into two categories:
      </p>
      
      <ul className="list-disc pl-6 mb-4">
        <li className="mb-2"><strong>Internal barriers</strong> within SMEs, such as limited ESG awareness, weak reporting capacity, and resource constraints; and</li>
        <li><strong>External barriers</strong> across the wider ecosystem, including inadequate ESG infrastructure, insufficient incentives, and fragmented guidance frameworks.</li>
      </ul>
      
      <p className="mb-4">
        Together, these factors undermine SME readiness and credibility, restricting their participation in sustainable finance landscape and widening the gap between the availability of capital and the ability to access it.
      </p>
      
      <h3 className="text-lg font-semibold mb-3 text-blue-400">INTERNAL BARRIERS</h3>
      
      <h4 className="font-semibold mb-2">Limited Awareness:</h4>
      
      <p className="mb-4">
        Many SMEs remain unaware of ESG-linked finance and its associated reporting requirements. This knowledge gap extends to critical concepts such as ESG metrics, climate risk disclosures, and performance-based loan covenants<sup><a href={footnoteLink(footnoteIndex(1))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(1)}</a></sup>. A 2023 global survey revealed that while 83% of SMEs recognise the importance of sustainability, only 8% actually report on sustainability issues, underscoring the gap between recognition and practical integration<sup><a href={footnoteLink(footnoteIndex(2))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(2)}</a></sup>. In Nigeria, "insufficient awareness" is consistently cited as a key reason for limited sustainability reporting, with many SMEs lacking the necessary knowledge and resources to track and disclose their ESG performance<sup><a href={footnoteLink(footnoteIndex(3))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(3)}</a></sup>. To address this, initiatives led by organizations such as the UN Global Compact Network Nigeria, in collaboration with the Financial Reporting Council of Nigeria (FRC) and Integrity Organisation, have introduced guidelines such as the Small and Medium Enterprises Corporate Governance Guidelines (SME-CGG).
      </p>
      
      {/* ESG Policy Implementation Timeline */}
      <div className="my-8">
        <h3 className="text-lg font-semibold mb-4 text-blue-600">ESG Policy Implementation Roadmap</h3>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="timeline-container">
            {[
              { year: '2024', title: 'Initial Assessment', description: 'Baseline ESG evaluation completed', status: 'completed' },
              { year: '2025', title: 'Capacity Building', description: 'Training programs launched for 500 SMEs', status: 'in-progress' },
              { year: '2026', title: 'Regulatory Framework', description: 'New ESG disclosure requirements implemented', status: 'planned' },
              { year: '2027', title: 'Funding Mechanisms', description: 'Sustainable finance instruments deployed', status: 'planned' },
              { year: '2028', title: 'Full Compliance', description: 'Achieve 80% ESG compliance across sectors', status: 'planned' }
            ].map((item) => (
              <div key={`${item.year}-${item.title}`} className="timeline-item">
                <div className={`timeline-marker ${item.status}`}>
                  {item.year.slice(-2)}
                </div>
                <div className="timeline-content">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Awareness to Action Chasm Infographic */}
      <div className="my-8">
        <AwarenessToActionChasm />
      </div>
    </ReactPaginatedContent>
  );
};

export { defaultFootnotes };

