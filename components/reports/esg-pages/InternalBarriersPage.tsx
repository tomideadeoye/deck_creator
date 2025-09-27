import React from 'react';
import { HybridPage } from '../HybridPage';

interface InternalBarriersPageProps {
  pageNumber: number;
  footnoteStart?: number;
  width?: number;
  height?: number;
}

export const InternalBarriersPage: React.FC<InternalBarriersPageProps> = ({
  pageNumber,
  footnoteStart = 1,
  width = 794,
  height = 1123
}) => {
  const content = `
    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">DEMAND SIDE</h2>

    <p class="mb-4">
      Despite the expanding pool of sustainability-linked capital, Nigerian SMEs remain largely excluded from accessing it, due to persistent demand-side constraints. As global and domestic capital flows increasingly prioritise ESG considerations, SMEs face growing expectations that they are often unprepared to meet.
    </p>

    <p class="mb-4">
      This exclusion chiefly stems from structural and institutional challenges within the SME segment itself. These demand-side barriers can be grouped into two categories:
    </p>

    <ul class="list-disc pl-6 mb-4">
      <li class="mb-2"><strong>Internal barriers</strong> within SMEs, such as limited ESG awareness, weak reporting capacity, and resource constraints; and</li>
      <li><strong>External barriers</strong> across the wider ecosystem, including inadequate ESG infrastructure, insufficient incentives, and fragmented guidance frameworks.</li>
    </ul>

    <p class="mb-4">
      Together, these factors undermine SME readiness and credibility, restricting their participation in sustainable finance landscape and widening the gap between the availability of capital and the ability to access it.
    </p>

    <h3 class="text-lg font-semibold mb-3 text-blue-400">INTERNAL BARRIERS</h3>

    <h4 class="font-semibold mb-2">Limited Awareness:</h4>

    <p class="mb-3">
      Many SMEs remain unaware of ESG-linked finance and its associated reporting requirements. This knowledge gap extends to critical concepts such as ESG metrics, climate risk disclosures, and performance-based loan covenants. A 2023 global survey revealed that while 83% of SMEs recognise the importance of sustainability, only 8% actually report on sustainability issues, underscoring the gap between recognition and practical integration. In Nigeria, "insufficient awareness" is consistently cited as a key reason for limited sustainability reporting, with many SMEs lacking the necessary knowledge and resources to track and disclose their ESG performance. To address this, initiatives led by organizations such as the UN Global Compact Network Nigeria, in collaboration with the Financial Reporting Council of Nigeria (FRC) and Integrity Organisation, have introduced guidelines such as the Small and Medium Enterprises Corporate Governance Guidelines (SME-CGG).
    </p>

    <h4 class="font-semibold mb-2">Poor Reporting Capacity:</h4>

    <p class="mb-4">
      Few small firms have the systems required to track non-financial performance. A global study revealed that only about 9% of SMEs operate formal sustainability-reporting programmes, largely due to constraints of time, expertise, and budget. Without baseline data on emissions, water use, waste generation, employee metrics, or governance practices, SMEs are unable to meet the minimum entry requirements for green bonds, sustainability-linked loans, or climate funds.
    </p>

    <p class="mb-4">
      In Nigeria, this gap is even more pronounced. A 2023 industry study concluded that "the vast majority of SMEs do not collect or manage any form of ESG-related data." Reported challenges include (a) lack of consistent and reliable data on ESG metrics; (b) difficulty in measuring and quantifying social and environmental impacts; and (c) financial and resource constraints. The informal nature of many Nigerian SMEs further exacerbates this issue, with some lacking even basic financial records. This creates a vicious cycle: data gaps hinder reporting, poor reporting limits access to sustainable finance, and lack of financing prevents investment in the very systems needed to improve reporting. Addressing this requires solutions that build fundamental data infrastructure and literacy, including business formalisation and digital transformation, which can then be leveraged for sustainability reporting. The complexity and fragmentation of current reporting regimes also highlight the need for simplified, standardized, and interoperable reporting frameworks tailored specifically for SMEs.
    </p>

    <h4 class="font-semibold mb-2">Limited Staff and Tools:</h4>

    <p class="mb-4">
      Most SMEs lack in-house ESG specialists and adequate data-management tools, making the collection and verification of ESG indicators difficult. Reports indicate that the vast majority of SMEs neither employ sustainability experts nor use automated systems, which prevents them from responding effectively to lenders' data requests. As a result, they struggle to produce the disclosures necessary for banks or investors to assess sustainability performance, conduct due diligence, or structure performance-based pricing. Addressing this requires two parallel solutions. Firstly, the development and promotion of accessible, affordable, and user-friendly digital tools for ESG data collection and reporting – tools that are localised, intuitive, and easily integrated into existing SME workflows. Achieving this will require collaboration between technology providers, financial institutions, and SME-support organizations. Secondly, beyond technological tools, the human-capital gap within SMEs must be tackled through systematic upskilling of existing staff in sustainability principles and practices, complemented by accessible pools of external advisory support.
    </p>

    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/top_barriers_to_sustainability.png"
        alt="Internal Barriers to ESG Integration"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>
    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/nigeria_regulatory_lag_timeline.png"
        alt="High Uncertainty in ESG Investments"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>

    <h4 class="font-semibold mb-2">High Uncertainty:</h4>

    <p class="mb-4">
      SMEs also operate in highly volatile markets characterised by policy
      shifts and economic instability, which the OECD identifies as "one of
      the greatest barriers" for SMEs in pursuing green initiatives
      . SMEs often hesitate to invest in sustainability due to concerns about
      uncertain returns or future regulatory changes. A 2025 World Economic
      Forum (WEF) report found that 47% of manufacturing SMEs cited "policy
      uncertainty" as a significant barrier
      . While Nigeria has endorsed the adoption of ISSB's IFRS S1 and S2
      standards with mandatory ESG disclosures from 2028, the phased
      implementation implies a period of voluntary adoption where clarity may
      still be developing
      . Broader macroeconomic developments such as fuel subsidy removals and
      exchange rate reforms, further contribute to instability, undermining
      SMEs' ability for long-term planning, including sustainability
      investments. This "regulatory lag" fosters a "wait-and-see" mentality.
    </p>

    <p class="mb-4">
      To counter this, clear, consistent, and long-term policy signals from
      governments are critical, including a stable regulatory environment,
      well-defined incentives, and a transparent roadmap for sustainability
      integration. Furthermore, the WEF survey also highlights that 53% of
      SMEs identify competing priorities such as cost pressures and business
      expansion as the main obstacles. This suggests that even with regulatory
      clarity, immediate financial and operational constraints make long-term
      sustainability investments a lower priority
      .
    </p>

    <h4 class="font-semibold mb-2">Short-term Survival Focus:</h4>

    <p class="mb-4">
      Operating on tight margins, SMEs tend to prioritize immediate needs over
      long-term sustainability, often putting ESG initiatives on the back
      burner due to time and cash pressures. In practice, this means survival
      needs often supersede strategic green planning, and ESG becomes a "nice
      to have" rather than a core business priority, especially when its
      return on investment (ROI) is uncertain or indirect. PwC's MSME Survey
      2024 in Nigeria found "inadequate access to finance" as the number one
      challenge for 35% of businesses, while over 50% reported falling sales
      due to high prices and weak consumer spending power
      . Other reports highlight additional pressures such as "obtaining
      finance, finding customers and infrastructure deficits"
      . These factors directly explain why short-term cashflow and immediate
      survival dominate SME priorities.
    </p>

    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/falling_sales_challenge.png"
        alt="Fragmented Information Landscape"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>
    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/incentive_vacuum_and_funding_chasm.png"
        alt="Fragmented Information Landscape"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>
  `;

  return (
    <HybridPage
      key={`internal-barriers-${pageNumber}`}
      pageNumber={pageNumber}
      htmlContent={content}
      components={{}}
      footnotes={undefined}
      footnoteStart={footnoteStart}
      useColumns={true}
      width={width}
      height={height}
    />
  );
};