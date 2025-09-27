import React from 'react';
import { HybridPage } from '../HybridPage';

interface GovernancePageProps {
  pageNumber: number;
  footnoteStart?: number;
  width?: number;
  height?: number;
}

export const GovernancePage: React.FC<GovernancePageProps> = ({
  pageNumber,
  footnoteStart = 1,
  width = 794,
  height = 1123
}) => {
  const content = `
    <h1 class="text-2xl font-bold mb-4 text-blue-600 mt-12">Governance Challenges and ESG Integration</h1>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Governance Challenges and Opportunities</h2>

    <p class="mb-4">
      Effective governance is crucial for successful ESG integration in Nigeria's industrial sector. This encompasses regulatory frameworks, corporate governance practices, and institutional capacity. The country has made progress in developing ESG-related regulations, but implementation remains inconsistent<sup><a href="#footnote-${footnoteStart + 8}" class="text-blue-600 hover:text-blue-800">9</a></sup>.
    </p>

    <p class="mb-4">
      Corruption, bureaucratic inefficiencies, and weak institutional frameworks continue to hinder the effective implementation of industrial policies. These governance challenges are particularly pronounced at the state and local levels, where many manufacturing facilities are located. Addressing these issues requires coordinated efforts across multiple government agencies and sustained political commitment.
    </p>

    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/litigation_risk_theme.png"
        alt="Governance Challenges and Opportunities"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Pathways to Sustainable Industrialization</h2>

    <p class="mb-4">
      Achieving sustainable industrialization in Nigeria requires a multi-faceted approach that addresses environmental, social, and governance challenges simultaneously. Key strategies include:
    </p>

    <ul class="list-disc pl-6 mb-4">
      <li class="mb-2">Developing targeted financial instruments to support SME adoption of clean technologies</li>
      <li class="mb-2">Strengthening regulatory frameworks and enforcement mechanisms</li>
      <li class="mb-2">Building institutional capacity for ESG implementation and monitoring</li>
      <li class="mb-2">Promoting public-private partnerships to share the costs of sustainable practices</li>
      <li class="mb-2">Investing in skills development and technology transfer programs</li>
    </ul>

    <p class="mb-4">
      The successful integration of ESG principles into Nigeria's industrialization strategy will require sustained commitment from government, industry, and civil society. While the challenges are significant, the potential benefits in terms of economic resilience, environmental protection, and social equity make this transition essential for long-term prosperity.
    </p>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Demand-Side and Supply-Side Barriers</h2>

    <p class="mb-4">
      On the demand side, SMEs face internal barriers such as the absence of ESG-related data or metrics, the lack tailored ESG standards, and limited awareness or capacity to integrate ESG considerations into daily operations or long-term strategy. Most SMEs also lack the technical resources to track, measure, or report on ESG performance and, these are often required by sustainability-focused lenders and investors. On the supply side, financial institutions are developing internal ESG frameworks in response to evolving regulatory requirements and international standards. However, these frameworks are typically designed for large corporates and rarely account for the unique constraints of SMEs. As a result, sustainable finance products are often too complex, rigid, or inaccessible for SMEs to access effectively. Moreover, government and market-level interventions intended to support MSMEs often prove ineffective or remain underutilized.
    </p>

    <div class="my-3 flex justify-center">
      <img
        src="/bridgin_financing_gap/access_to_finance_priority.png"
        alt="Demand-Side vs Supply-Side Challenges"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>

    <p class="mb-4">
      For example, although Nigeria has introduced initiatives such as the National Collateral Registry, the Development Bank of Nigeria, and the Bank of Industry's energy-efficient loan schemes, their overall impact remains limited. The PwC MSME Survey (2024) further highlights priority areas for reforms, including: (i) improving access to affordable finance; (ii) streamlining regulatory burdens; (iii) enhancing MSME adaptability to shifting market conditions; and (iv) accelerating digital and green transformation through targeted incentives<sup><a href="#footnote-${footnoteStart + 9}" class="text-blue-600 hover:text-blue-800">10</a></sup>.
    </p>

    <p class="mb-4">
      The disconnect between both sides has contributed to a significant gap in SME-tailored sustainability finance products, leaving a large segment of the private sector excluded from Nigeria's transition to a greener and more inclusive economy. This exclusion is particularly concerning given Nigeria's commitment to achieving net-zero emissions by 2060. SMEs will be central to this transition—particularly in energy, agriculture, manufacturing, and transport sectors. Yet without practical and scalable pathways to align with ESG objectives, they risk being left behind in the evolving green economy.
    </p>

    <p class="mb-4">
      This paper – the first in a three-part series – provides a comprehensive analysis of both supply-side and demand-side opportunities and challenges facing Nigerian SMEs in their pursuit of sustainability-linked capital. It seeks to highlight the disconnect between financier expectations and SME realities, and to propose actionable recommendations to strengthen SME access to sustainable finance.
    </p>
  `;

  return (
    <HybridPage
      key={`governance-${pageNumber}`}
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