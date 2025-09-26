import React from 'react';
import { ReactPaginatedContent } from '../AdvancedPaginatedContent';
import { DataDeficiencyCycle } from '../../infographics/DataDeficiencyCycle';

interface ESGPage5Props {
  pageNumber?: number;
  footnoteStart?: number;
  footnotes?: string[];
}

const defaultFootnotes = [
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',
  'Hogan Lovells (n.d.) *Are SMEs Being Excluded from Sustainable Finance?* Available at: <https://www.hoganlovells.com/en/publications/are-smes-being-excluded-from-sustainable-finance> (Accessed 3 August 2025)',
  'OECD (2022) *Financing SMEs for Sustainability*, p. 44. Available at: <https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/12/financing-smes-for-sustainability_19414952/a5e94d92-en.pdf> (Accessed 3 August 2025)',
  'World Economic Forum (2025) *Fast-tracking SME sustainability could accelerate global climate targets and unlock economic value*. <https://www.weforum.org/press/2025/06/fast-tracking-sme-sustainability-could-accelerate-global-climate-targets-and-unlock-economic-value-says-new-report/> (Accessed 3 August 2025)'
];

export const ESGPage5: React.FC<ESGPage5Props> = ({ pageNumber, footnoteStart = 1, footnotes = defaultFootnotes }) => {
  const footnoteLink = (num: number) => `#footnote-${num}`;
  const footnoteIndex = (index: number) => footnoteStart + index - 1;

  return (
    <ReactPaginatedContent
      pageNumberStart={pageNumber}
      footnoteStart={footnoteStart}
      footnotes={footnotes}
    >
      <h4 className="font-semibold mb-2">Poor Reporting Capacity:</h4>
      
      <p className="mb-4">
        Few small firms have the systems required to track non-financial performance. A global study revealed that only about 9% of SMEs operate formal sustainability-reporting programmes, largely due to constraints of time, expertise, and budget<sup><a href={footnoteLink(footnoteIndex(1))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(1)}</a></sup>. Without baseline data on emissions, water use, waste generation, employee metrics, or governance practices, SMEs are unable to meet the minimum entry requirements for green bonds, sustainability-linked loans, or climate funds.
      </p>

      {/* Data Deficiency Cycle Infographic */}
      <div className="my-8">
        <DataDeficiencyCycle />
      </div>
      
      <p className="mb-4">
        In Nigeria, this gap is even more pronounced. A 2023 industry study concluded that "the vast majority of SMEs do not collect or manage any form of ESG-related data."<sup><a href={footnoteLink(footnoteIndex(2))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(2)}</a></sup> Reported challenges include (a) lack of consistent and reliable data on ESG metrics; (b) difficulty in measuring and quantifying social and environmental impacts; and (c) financial and resource constraints<sup><a href={footnoteLink(footnoteIndex(3))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(3)}</a></sup>. The informal nature of many Nigerian SMEs further exacerbates this issue, with some lacking even basic financial records. This creates a vicious cycle: data gaps hinder reporting, poor reporting limits access to sustainable finance, and lack of financing prevents investment in the very systems needed to improve reporting. Addressing this requires solutions that build fundamental data infrastructure and literacy, including business formalisation and digital transformation, which can then be leveraged for sustainability reporting. The complexity and fragmentation of current reporting regimes also highlight the need for simplified, standardized, and interoperable reporting frameworks tailored specifically for SMEs.
      </p>
      
      <h4 className="font-semibold mb-2">Limited Staff and Tools:</h4>
      
      <p className="mb-4">
        Most SMEs lack in-house ESG specialists and adequate data-management tools, making the collection and verification of ESG indicators difficult. Reports indicate that the vast majority of SMEs neither employ sustainability experts nor use automated systems, which prevents them from responding effectively to lenders' data requests<sup><a href={footnoteLink(footnoteIndex(4))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(4)}</a></sup>. As a result, they struggle to produce the disclosures necessary for banks or investors to assess sustainability performance, conduct due diligence, or structure performance-based pricing. Addressing this requires two parallel solutions. Firstly, the development and promotion of accessible, affordable, and user-friendly digital tools for ESG data collection and reporting – tools that are localised, intuitive, and easily integrated into existing SME workflows. Achieving this will require collaboration between technology providers, financial institutions, and SME-support organizations. Secondly, beyond technological tools, the human-capital gap within SMEs must be tackled through systematic upskilling of existing staff in sustainability principles and practices, complemented by accessible pools of external advisory support.
      </p>
    
  
    </ReactPaginatedContent>
  );
};

export { defaultFootnotes };

