import React from 'react';
import { ReactPaginatedContent } from '../AdvancedPaginatedContent';
import { SmeEconomicEngine } from '../../infographics/SmeEconomicEngine';

interface ESGPage1Props {
  pageNumber?: number;
  footnoteStart?: number;
  footnotes?: string[];
}

const defaultFootnotes = [
  'World Bank SME Finance. Available at <https://www.worldbank.org/en/topic/smefinance> (Accessed 3 August 2025)',
  'World Finance (n.d.) *Can hybrid finance unburden Africa\'s shaky SME sector?* Available at: <https://www.worldfinance.com/markets/can-hybrid-finance-unburden-africas-shaky-sme-sector> (Accessed 3 August 2025)',
  'Moniepoint (n.d.) *Nigeria small business statistics: Everything you should know in 2024*. Available at <https://moniepoint.com/blog/nigeria-small-business-statistics> (Accessed 3 August 2025)',
  'Section 2 of the National Minimum Wage (Amendment) Act, 2024, provides that every employer in Nigeria shall pay a national minimum wage of not less than ₦70,000.00 per month to every worker under his/her establishment. The Act also shortened the wage rate review period from 5 years to 3 years.'
];

export const ESGPage1: React.FC<ESGPage1Props> = ({ pageNumber, footnoteStart = 1, footnotes = defaultFootnotes }) => {
  const footnoteLink = (num: number) => `#footnote-${num}`;
  const footnoteIndex = (index: number) => footnoteStart + index - 1;

  return (
    <ReactPaginatedContent
      pageNumberStart={pageNumber}
      footnoteStart={footnoteStart}
      footnotes={footnotes}
    >
      <h1 className="text-2xl font-bold mb-4 text-blue-600">Bridging the ESG Finance Gap: Demand and Supply-Side Constraints Facing Nigerian Small and Medium-Sized Enterprises (SMEs)</h1>

      <h2 className="text-xl font-semibold mb-3 mt-6 text-blue-500">Introduction</h2>

      <p className="mb-4">
        Small and Medium-sized Enterprises (SMEs) form the backbone of economies globally, driving inclusive growth, job creation, poverty reduction, and innovation. Worldwide, SMEs make up around 90% of businesses and contribute over 50% of global GDP<sup><a href={footnoteLink(footnoteIndex(1))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(1)}</a></sup>. The impact is even more pronounced in Africa, where they represent over 90% of all businesses and provide nearly 80% of total employment<sup><a href={footnoteLink(footnoteIndex(2))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(2)}</a></sup>. In Nigeria, SMEs account for 96% of all businesses, contribute 48% to national GDP, and employ about half of the country's workforce<sup><a href={footnoteLink(footnoteIndex(3))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(3)}</a></sup>.
      </p>

      {/* SME Economic Impact Infographic */}
      <div className="my-8">
        <SmeEconomicEngine />
      </div>

      {/* <SMEDominanceCharts /> */}

      {/* <ESGFinanceGapVisual /> */}

      <p className="mb-4">
        As a dominant force, SMEs are well-positioned to shape environmental, social, and governance (ESG) outcomes through their operations, workforce practices, and governance structures. Although individual SMEs have relatively modest operations, their collective environmental impact is substantial, particularly in terms of cumulative carbon emissions. On the social front, SME businesses often fall short in addressing labour standards, inequality concerns, or broader community development. For instance, Nigeria's recent minimum wage increased from ₦30,000 to ₦70,000<sup><a href={footnoteLink(footnoteIndex(4))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(4)}</a></sup> has not been widely adopted in the SME sector due to affordability concerns or weak enforcement. In addition, structured corporate social responsibility initiatives are largely absent, even at a small scale.
      </p>

      <p className="mb-4">
        From a governance perspective, many SMEs operate informally or semi-formally, with limited or no internal structure to support for decision-making, financial transparency, accountability, or regulatory compliance. This weak governance framework often leads to mismanagement, business fragility, and ultimately financial collapse. Considering that SMEs account for the majority of employment in Nigeria, such failures contribute significantly to rising unemployment and economic instability.
      </p>

    
    </ReactPaginatedContent>
  );
};

(ESGPage1 as any).defaultProps = {
  footnotes: defaultFootnotes
};