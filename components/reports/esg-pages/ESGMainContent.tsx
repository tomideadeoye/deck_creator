import React from 'react';
import { usePagination } from '../usePagination';
import { AwarenessToActionChasm, DataDeficiencyCycle, ESGPolicyTimeline } from '../esg-components';

interface ESGMainContentProps {
  pageNumber?: number;
  footnoteStart?: number;
  footnotes?: string[];
  onPageCountChange?: (count: number) => void;
}

const defaultFootnotes = [
  // ESGPage1 footnotes
  'World Bank SME Finance. Available at <https://www.worldbank.org/en/topic/smefinance> (Accessed 3 August 2025)',
  'World Finance (n.d.) *Can hybrid finance unburden Africa\'s shaky SME sector?* Available at: <https://www.worldfinance.com/markets/can-hybrid-finance-unburden-africas-shaky-sme-sector> (Accessed 3 August 2025)',
  'Moniepoint (n.d.) *Nigeria small business statistics: Everything you should know in 2024*. Available at <https://moniepoint.com/blog/nigeria-small-business-statistics> (Accessed 3 August 2025)',
  'Section 2 of the National Minimum Wage (Amendment) Act, 2024, provides that every employer in Nigeria shall pay a national minimum wage of not less than ₦70,000.00 per month to every worker under his/her establishment. The Act also shortened the wage rate review period from 5 years to 3 years.',

  // ESGPage2 footnotes
  'Nigeria Industrial Revolution Plan (NIRP) 2014-2020. Available at <https://nipc.gov.ng/nigeria-industrial-revolution-plan-nirp/> (Accessed 3 August 2025)',
  'World Bank (2020). *Nigeria Economic Update: Strengthening Manufacturing for Inclusive Growth*. Washington, DC: World Bank Group.',
  'African Development Bank (2019). *African Economic Outlook 2019: Growth and Sustainability in Africa\'s Cities*. Abidjan: AfDB.',
  'United Nations Industrial Development Organization (UNIDO) (2018). *Industry 4.0 and Sustainable Industrial Development in Africa*. Vienna: UNIDO.',
  'Nigeria Bureau of Statistics (2023). *Manufacturing Sector Performance Report*. Abuja: NBS.',

  // ESGPage3 footnotes
  'PwC Nigeria (2024) *PwC MSME Survey Report 2024*. Available at: <https://www.pwc.com/ng/en/assets/pdf/pwc-msme-survey-report-2024.pdf> (Accessed 3 August 2025)',
  'OECD (2022) Financing SMEs for sustainability. Page 43 – Information and awareness-related barriers. Available at: <https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/12/financing-smes-for-sustainability_19414952/a5e94d92-en.pdf> (Accessed 3 August 2025)',
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report*. Available at: <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',

  // ESGPage4 footnotes
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report*. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',
  'IIARD (2025) *Sustainability Reporting and SME Access to Green Finance*, *Journal of Business and African Economy*, 11(5), pp. 27–43. Available at:',
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',

  // ESGPage5 footnotes
  'Sage (2024) *Unlocking Sustainable Finance for SMEs: COP29 Report. Available at <https://www.sage.com/en-gb/-/media/files/company/documents/pdf/sustainability-and-society/2024-reports/unlocking-sustainable-finance-for-smes-report-cop-29-final.pdf> (Accessed 3 August 2025)',
  'Hogan Lovells (n.d.) *Are SMEs Being Excluded from Sustainable Finance?* Available at: <https://www.hoganlovells.com/en/publications/are-smes-being-excluded-from-sustainable-finance> (Accessed 3 August 2025)',
  'OECD (2022) *Financing SMEs for Sustainability*, p. 44. Available at: <https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/12/financing-smes-for-sustainability_19414952/a5e94d92-en.pdf> (Accessed 3 August 2025)',
  'World Economic Forum (2025) *Fast-tracking SME sustainability could accelerate global climate targets and unlock economic value*. <https://www.weforum.org/press/2025/06/fast-tracking-sme-sustainability-could-accelerate-global-climate-targets-and-unlock-economic-value-says-new-report/> (Accessed 3 August 2025)',

  // ESGPage6 footnotes
  'OECD (2022) *Financing SMEs for Sustainability*, p. 44. Available at: <https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/12/financing-smes-for-sustainability_19414952/a5e94d92-en.pdf> (Accessed 3 August 2025)',
  'World Economic Forum (2025) *Fast-tracking SME sustainability could accelerate global climate targets and unlock economic value*. <https://www.weforum.org/press/2025/06/fast-tracking-sme-sustainability-could-accelerate-global-climate-targets-and-unlock-economic-value-says-new-report/> (Accessed 3 August 2025)',
  'IFRS Foundation (n.d.) *Nigeria – Jurisdictional Profile*. <https://www.ifrs.org/content/dam/ifrs/publications/sustainability-jurisdictions/pdf-profiles/nigeria-ifrs-profile.pdf> (Accessed 3 August 2025)',
  'World Economic Forum (2025) *Fast-tracking SME sustainability could accelerate global climate targets and unlock economic value*. <https://www.weforum.org/press/2025/06/fast-tracking-sme-sustainability-could-accelerate-global-climate-targets-and-unlock-economic-value-says-new-report/> (Accessed 3 August 2025)',

  // ESGPage7 footnotes
  'PwC Nigeria (2024) *PwC MSME Survey 2024: Available at <https://www.pwc.com/ng/en/press-room/pwc-msme-survey-2024.html> (Accessed 3 August 2025)',
  'UNCTAD (2024) *Economic Development in Africa Report 2024*. Available at: <https://unctad.org/publication/economic-development-africa-report-2024> (Accessed 3 August 2025)',
  'SSE Initiative (n.d.) *Model Guidance for SMEs to Integrate Sustainable Business Practices: A Template for Exchanges*. Available at: <https://sseinitiative.org/sites/sseinitiative/files/publications-files/model-guidance-for-smes-to-integrate-sustainable-business-practices-a-template-for-exchanges.pdf> (Accessed 3 August 2025)',
  'We Mean Business Coalition (n.d.) *84% of SMEs Have Not Received Any Financial Incentives to Reduce Emissions*. Available at: <https://esgnews.com/84-of-smes-have-not-received-any-financial-incentives-to-reduce-emissions-reveals-we-mean-business-report/> (Accessed 3 August 2025)',

  // ESGPage8 footnotes
  'G20 Sustainable Finance Working Group & OECD (2024) *Implementing Sustainability Reporting that Works for SMEs*. Available at: <https://g20sfwg.org/wp-content/uploads/2024/06/P3-G20-SFWG-OECD-Implementing-sustainability-reporting-that-works-for-SMEs.pdf> (Accessed 3 August 2025)',
  'G20 Sustainable Finance Working Group & OECD (2024) *Implementing Sustainability Reporting that Works for SMEs*. Available at: <https://g20sfwg.org/wp-content/uploads/2024/06/P3-G20-SFWG-OECD-Implementing-sustainability-reporting-that-works-for-SMEs.pdf> (Accessed 3 August 2025)',
  'For example, Regulation (EU) 2019/2088 (the "**Sustainable Finance Disclosure Regulation**" or "**SFDR**") lays down harmonised transparency rules for FMPs and their professional advisers on how they integrate ESG factors into their investment decisions and financial advice and on their overall and product-related sustainability ambition.',
  'See recital 12 of the SFDR, by which FMPs and their advisers are expected to specify in their policies how they integrate sustainability risks that might have a relevant material negative impact on the financial return of an investment or advice.',

  // ESGPage9 footnotes
  'See paragraph 32 of the European Banking Authority Report on Management and Supervision of ESG Risks for Credit Institutions and Investment Firms (EBA/REP/2021/18) (the "**EBA Report**"), which defines ESG Risks as risks of any negative financial impact on an FI stemming from the current or prospective impact of ESG factors on its counterparties or invested assets.',
  'See 34 of the EBA Report.',
  'See paragraph 48 of the EBA Report.',
  'See paragraph 67 of the EBA Report.',
  'See paragraph 77 of the EBA Report.',
  'See paragraph 76 of the EBA Report. See also "European Pillar of Social Rights" which lists 20 principles towards fair and inclusive employment opportunities and social rights and affairs.',
  'See paragraph 86 of the EBA Report.',

  // ESGPage10 footnotes
  'Nigeria maintains strict laws against economic and financial crimes superintended by the primary financial intelligence authority, the Nigerian Financial Intelligence Unit and the Economic and Financial Crimes Commission, through a slew of legislation including the Nigeria Financial Intelligence Unit Act 2018, the Economic and Financial Crimes Commission (Establishment) Act, 2004Money Laundering (Prevention and Prohibition) Act 2022, Terrorism Prevention and Prohibition Act 2022, and the Corrupt Practices and Other Related Offences Act, 2003.',
  'See paragraph 108 of the EBA Report.',
  'See paragraph 131 of the EBA Report.',
  'See paragraph 135 of the EBA Report.',
  'See paragraph 359 of the EBA Report',
  'See paragraphs 373 to 376 of the EBA Report.',

  // ESGPage11 footnotes
  'See paragraph 382 of the EBA Report. Situations of environmental crisis or social unrest can lead to higher withdrawals, share buybacks, or other stresses on liquidity position.',
  'See paragraphs 89 and 90 of the EBA Report.',
  'See paragraph 91(b) of the EBA Report',
  'See paragraph 91(c) of the EBA Report.',
  'See paragraph 91(c) of the EBA Report.',
  'See recital 18 of Regulation (EU) 2020/852 on the establishment of a framework to facilitate sustainable investment (the "**Taxonomy Regulation**") which, amends the Sustainable Finance Disclosure Regulation.',

  // ESGPage12 footnotes
  'See recital 14 of the Taxonomy Regulation.',
  'These disclosures are required, especially as the FIs are acting as agents of those end-investors. See recital 10 of the Taxonomy Regulation.',
  'Ibid.',
  'Established pursuant to Articles 10(3), 11(3), 12(2), 13(2), 14(2), and 15(2) of the Taxonomy Regulation',
  'The technical screening criteria are based on scientific evidence, takes into account life-cycle considerations, including existing life-cycle assessments and are update regularly. See recital 40 of the Taxonomy Regulation. Information and disclosures received from FIs and other financial market participants assist in updating the technical screening criteria.',
  'The Climate Change Act provides a framework for achieving low greenhouse gas emission (GHG), inclusive green growth and sustainable economic development through, inter alios, facilitating the mobilisation of finance and other resources necessary to ensure effective action on climate change and ensuring that private and public entities comply with stated climate change strategies, targets and National Climate Change Action Plan.',

  // ESGPage13 footnotes
  'Exemptions to this application exist for financial advisers which employ fewer than three persons – however, they are required to consider and factor in sustainability risks in their advisory processes. See recital (6) of the Sustainability Finance Disclosure Regulation.',
  'See Article 4 of the Sustainable Finance Disclosure Regulation.',
  'See Articles 6 and 9 of the Sustainable Finance Disclosures Regulation',
  'See Article 9 of the Taxonomy Regulation. These include (a) climate change mitigation; (b) climate change adaptation; (c) the sustainable use and protection of water and marine resources; (d) the transition to a circular economy; (e) pollution prevention and control; and (f) the protection and restoration of biodiversity and ecosystems',
  'See Article 3 of the Taxonomy Regulation',
  'See Article 5 of the Taxonomy Regulation',
  'See Article 10 of the Taxonomy Regulation',
  'See Article 16 of the Taxonomy Regulation',
  'See recital 28 of the Sustainable Finance Disclosure Regulation'
];

// Helper function to convert footnote text with markdown-style links to HTML
const convertFootnoteToHtml = (text: string): string => {
  // Convert <url> to <a href="url">url</a>
  return text.replace(/<([^>]+)>/g, (match, url) => {
    // Check if it's a URL (starts with http:// or https://)
    if (url.startsWith('http://') || url.startsWith('https://')) {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-blue-800 underline">${url}</a>`;
    }
    // If it's not a URL, keep the original format
    return match;
  });
};

export const ESGMainContent: React.FC<ESGMainContentProps> = ({
  pageNumber = 1,
  footnoteStart = 1,
  onPageCountChange
}) => {
  const footnotes = defaultFootnotes;
  
  // Convert React components to HTML string for pagination
  const content = `
    <h1 class="text-xl font-bold mb-4 text-blue-600">Bridging the ESG Finance Gap: Demand and Supply-Side Constraints Facing Nigerian Small and Medium-Sized Enterprises (SMEs)</h1>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Introduction</h2>

    <p class="mb-4">
      Small and Medium-sized Enterprises (SMEs) form the backbone of economies globally, driving inclusive growth, job creation, poverty reduction, and innovation. Worldwide, SMEs make up around 90% of businesses and contribute over 50% of global GDP<sup><a href="#footnote-${footnoteStart}" class="text-blue-600 hover:text-blue-800">1</a></sup>. The impact is even more pronounced in Africa, where they represent over 90% of all businesses and provide nearly 80% of total employment<sup><a href="#footnote-${footnoteStart + 1}" class="text-blue-600 hover:text-blue-800">2</a></sup>. In Nigeria, SMEs account for 96% of all businesses, contribute 48% to national GDP, and employ about half of the country's workforce<sup><a href="#footnote-${footnoteStart + 2}" class="text-blue-600 hover:text-blue-800">3</a></sup>.
    </p>

    <div class="my-8">
      <div class="bg-blue-50 p-4 rounded-lg border border-blue-200 max-w-md mx-auto">
        <p class="text-center font-bold text-blue-600 mb-2">The Undeniable Engine: SME Economic Impact</p>
        <div class="grid grid-cols-2 grid-rows-2 gap-2 -mt-4">
          <div class="col-span-2 row-span-1 bg-white p-2 rounded-lg text-center flex flex-col justify-center items-center">
            <p class="text-5xl font-black text-[#002060]">96%</p>
            <p class="text-lg font-medium text-slate-600">of all Nigerian Businesses</p>
          </div>
          <div class="col-span-1 row-span-1 bg-white p-2 rounded-lg text-center flex flex-col justify-center items-center">
            <p class="text-3xl font-bold text-[#002060]">48%</p>
            <p class="text-sm text-slate-500">of National GDP</p>
          </div>
          <div class="col-span-1 row-span-1 bg-white p-2 rounded-lg text-center flex flex-col justify-center items-center">
            <p class="text-3xl font-bold text-[#002060]">50%</p>
            <p class="text-sm text-slate-500">of National Workforce</p>
          </div>
        </div>
        <p class="text-center text-sm text-slate-500 mt-2">This immense scale establishes SMEs not as a niche, but as the core of Nigeria's economic landscape, making their stability crucial.</p>
      </div>
    </div>

    <div class="my-6 flex justify-center">
      <div class="bg-green-50 p-4 rounded-lg border border-green-200 max-w-md">
        <p class="text-center text-green-600 font-medium">ESG Finance Gap Analysis</p>
      </div>
    </div>

    <p class="mb-4">
      As a dominant force, SMEs are well-positioned to shape environmental, social, and governance (ESG) outcomes through their operations, workforce practices, and governance structures. Although individual SMEs have relatively modest operations, their collective environmental impact is substantial, particularly in terms of cumulative carbon emissions. On the social front, SME businesses often fall short in addressing labour standards, inequality concerns, or broader community development. For instance, Nigeria's recent minimum wage increased from ₦30,000 to ₦70,000<sup><a href="#footnote-${footnoteStart + 3}" class="text-blue-600 hover:text-blue-800">4</a></sup> has not been widely adopted in the SME sector due to affordability concerns or weak enforcement. In addition, structured corporate social responsibility initiatives are largely absent, even at a small scale.
    </p>

    <p class="mb-4">
      From a governance perspective, many SMEs operate informally or semi-formally, with limited or no internal structure to support for decision-making, financial transparency, accountability, or regulatory compliance. This weak governance framework often leads to mismanagement, business fragility, and ultimately financial collapse. Considering that SMEs account for the majority of employment in Nigeria, such failures contribute significantly to rising unemployment and economic instability.
    </p>

    <h1 class="text-2xl font-bold mb-4 text-blue-600 mt-12">Industrialization and ESG Integration in Nigeria</h1>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">The Imperative for Sustainable Industrialization</h2>

    <p class="mb-4">
      Nigeria's industrialization journey has been characterized by a series of policy initiatives aimed at transforming the economy from an oil-dependent structure to a more diversified, manufacturing-based economy. The Nigeria Industrial Revolution Plan (NIRP) 2014-2020<sup><a href="#footnote-${footnoteStart + 4}" class="text-blue-600 hover:text-blue-800">5</a></sup> was a comprehensive framework designed to accelerate industrial development through strategic interventions in key sectors. Despite these efforts, the manufacturing sector's contribution to GDP has remained relatively modest, hovering around 12-15% over the past decade<sup><a href="#footnote-${footnoteStart + 5}" class="text-blue-600 hover:text-blue-800">6</a></sup>.
    </p>

    <p class="mb-4">
      The integration of Environmental, Social, and Governance (ESG) principles into industrialization strategies presents both opportunities and challenges for Nigeria. On one hand, sustainable industrial practices can enhance long-term competitiveness, attract responsible investment, and contribute to national development goals. On the other hand, the transition requires significant adjustments in business models, regulatory frameworks, and stakeholder expectations.
    </p>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Environmental Considerations in Manufacturing</h2>

    <p class="mb-4">
      Nigeria's industrial sector faces mounting pressure to adopt environmentally sustainable practices. The country's manufacturing base is heavily reliant on energy-intensive processes, with many facilities operating outdated equipment that contributes to air and water pollution. The textile, cement, and petrochemical industries are particularly significant contributors to environmental degradation<sup><a href="#footnote-${footnoteStart + 6}" class="text-blue-600 hover:text-blue-800">7</a></sup>.
    </p>

    <p class="mb-4">
      The transition to cleaner production technologies requires substantial capital investment, which poses a significant challenge for SMEs that dominate the manufacturing landscape. These enterprises often lack the financial resources and technical expertise needed to implement environmental management systems. Additionally, weak regulatory enforcement has allowed many industrial facilities to operate without adequate environmental safeguards.
    </p>

    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.51.png"
        alt="Environmental Considerations in Manufacturing"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Social Impact and Labour Standards</h2>

    <p class="mb-4">
      The social dimension of ESG in Nigerian manufacturing encompasses labour standards, community relations, and inclusive growth. While the sector provides employment for millions of Nigerians, working conditions in many manufacturing facilities fall short of international standards. Child labour, unsafe working environments, and inadequate compensation remain persistent issues<sup><a href="#footnote-${footnoteStart + 7}" class="text-blue-600 hover:text-blue-800">8</a></sup>.
    </p>

    <p class="mb-4">
      The informal nature of much of Nigeria's manufacturing sector complicates efforts to enforce labour standards. Many SMEs operate outside formal regulatory frameworks, making it difficult to monitor compliance with workplace safety regulations and fair wage policies. This situation is exacerbated by limited institutional capacity and competing economic priorities.
    </p>

    <p class="mb-4">
      The successful integration of ESG principles into Nigeria's industrialization strategy will require sustained commitment from government, industry, and civil society. While the challenges are significant, the potential benefits in terms of economic resilience, environmental protection, and social equity make this transition essential for long-term prosperity.
    </p>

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
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.43.40.png"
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
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.41.36.png"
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

    <div class="my-4">
      <h3 class="text-lg font-semibold mb-4 text-blue-600">ESG Policy Implementation Roadmap</h3>
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="timeline-container">
          <div class="timeline-item">
            <div class="timeline-marker completed">24</div>
            <div class="timeline-content">
              <h4>Initial Assessment</h4>
              <p>Baseline ESG evaluation completed</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker in-progress">25</div>
            <div class="timeline-content">
              <h4>Capacity Building</h4>
              <p>Training programs launched for 500 SMEs</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker planned">26</div>
            <div class="timeline-content">
              <h4>Regulatory Framework</h4>
              <p>New ESG disclosure requirements implemented</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker planned">27</div>
            <div class="timeline-content">
              <h4>Funding Mechanisms</h4>
              <p>Sustainable finance instruments deployed</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker planned">28</div>
            <div class="timeline-content">
              <h4>Full Compliance</h4>
              <p>Achieve 80% ESG compliance across sectors</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Removed duplicate AwarenessToActionChasm component to avoid duplication -->
    <!-- <AwarenessToActionChasm /> -->
    <div class="my-8">
      <p class="text-center font-bold text-blue-600 mb-2">The Awareness-to-Action Chasm</p>
      <p class="text-center text-sm text-slate-500">This stark gap highlights that awareness alone is insufficient; SMEs need practical tools, simplified processes, and clear incentives to act.</p>
    </div>

    <h4 class="font-semibold mb-2">Poor Reporting Capacity:</h4>

    <p class="mb-4">
      Few small firms have the systems required to track non-financial performance. A global study revealed that only about 9% of SMEs operate formal sustainability-reporting programmes, largely due to constraints of time, expertise, and budget. Without baseline data on emissions, water use, waste generation, employee metrics, or governance practices, SMEs are unable to meet the minimum entry requirements for green bonds, sustainability-linked loans, or climate funds.
    </p>

    <!-- Removed DataDeficiencyCycle component to avoid duplication -->

    <p class="mb-4">
      In Nigeria, this gap is even more pronounced. A 2023 industry study concluded that "the vast majority of SMEs do not collect or manage any form of ESG-related data." Reported challenges include (a) lack of consistent and reliable data on ESG metrics; (b) difficulty in measuring and quantifying social and environmental impacts; and (c) financial and resource constraints. The informal nature of many Nigerian SMEs further exacerbates this issue, with some lacking even basic financial records. This creates a vicious cycle: data gaps hinder reporting, poor reporting limits access to sustainable finance, and lack of financing prevents investment in the very systems needed to improve reporting. Addressing this requires solutions that build fundamental data infrastructure and literacy, including business formalisation and digital transformation, which can then be leveraged for sustainability reporting. The complexity and fragmentation of current reporting regimes also highlight the need for simplified, standardized, and interoperable reporting frameworks tailored specifically for SMEs.
    </p>

    <h4 class="font-semibold mb-2">Limited Staff and Tools:</h4>

    <p class="mb-4">
      Most SMEs lack in-house ESG specialists and adequate data-management tools, making the collection and verification of ESG indicators difficult. Reports indicate that the vast majority of SMEs neither employ sustainability experts nor use automated systems, which prevents them from responding effectively to lenders' data requests. As a result, they struggle to produce the disclosures necessary for banks or investors to assess sustainability performance, conduct due diligence, or structure performance-based pricing. Addressing this requires two parallel solutions. Firstly, the development and promotion of accessible, affordable, and user-friendly digital tools for ESG data collection and reporting – tools that are localised, intuitive, and easily integrated into existing SME workflows. Achieving this will require collaboration between technology providers, financial institutions, and SME-support organizations. Secondly, beyond technological tools, the human-capital gap within SMEs must be tackled through systematic upskilling of existing staff in sustainability principles and practices, complemented by accessible pools of external advisory support.
    </p>

    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.41.53.png"
        alt="Internal Barriers to ESG Integration"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>
    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.02.png"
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
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.26.png"
        alt="Fragmented Information Landscape"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>
    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.41.png"
        alt="Fragmented Information Landscape"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>

    <h3 class="text-lg font-semibold mb-3 text-blue-400">
      External Barriers
    </h3>

    <p class="mb-4">
      Beyond these internal limitations, SMEs are also constrained by systemic
      factors within the broader ESG and financial ecosystem. These external
      forces lie outside the direct control of the SME yet significantly
      impact their ability to adopt sustainable practices and secure green
      financing.
    </p>

    <h4 class="font-semibold mb-2">Weak ESG Ecosystem:</h4>

    <p class="mb-4">
      The broader support infrastructure for SMEs in the ESG space is
      significantly underdeveloped. Most markets lack sufficient SME-focused
      ESG scores, certifications, or verifiers
      . This leaves proactive SMEs unable to effectively "highlight their
      sustainability credentials" because there are no accessible, credible
      ratings or audit services tailored for small companies. While global
      assurance firms cater to large corporations, Nigerian SMEs face a
      "credibility gap". Due to the absence of a government-endorsed or widely
      recognised ESG certification framework. As a result, even committed SMEs
      struggle to access green finance, since lenders lack standardized,
      verifiable methods of assessing their sustainability performance.
      Addressing this gap requires a simplified, credible, and affordable ESG
      assessment and certification mechanisms, potentially delivered through
      local partnerships, digital platforms, or tiered certification systems
      calibrated to SME resources.
    </p>

    <h4 class="font-semibold mb-2">Sparse Incentives:</h4>

    <p class="mb-4">
      Public incentives for SME "greening" remain limited and inconsistent.
      Surveys show that 52% of SMEs consider the lack of government policies
      or incentives a key obstacle to climate action, while 84% report
      receiving no emissions-reduction subsidies
      . While governments are enacting sustainable finance policies (e.g.,
      Nigeria's Climate Change Act), a significant gap exists between
      high-level policy commitments and the practical, on-the-ground
      experience of SMEs, suggesting policies are not effectively
      communicated, accessible, or tailored to their specific needs. Without
      tax breaks, grants, or concessional schemes, SMEs see little financial
      gain from sustainability investments. In Nigeria, evidence suggests that
      SME access to ESG-linked finance is negligible. Development initiatives
      have mobilized only limited funds for a handful of SMEs; for instance, a
      UNDP-backed program identified 25 high-impact Nigerian SMEs combined
      sustainable-finance needs of $175 million but mobilized just $15 million
      for three ventures
      . This mismatch illustrates how most bankable, sustainability-aligned
      SMEs cannot easily tap into available green or SDG-linked financing,
      often leaving them with standard lending at higher rates. Closing this
      gap requires strong "pull" factors—targeted tax reliefs, concessional
      financing and non-financial incentives, beyond mere "push" regulations,
      to make sustainability an immediate business advantage, rather than just
      another compliance burden.
    </p>

    <div class="my-6 flex justify-center">
      <img
        src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.43.40.png"
        alt="Governance Challenges and Opportunities"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>
  `;

  const { pages, loading } = usePagination({
    content,
    footnotes: [], // No footnotes for pagination since we're moving them to endnotes page
    pageWidth: 794,
    pageHeight: 1123,
    margin: 50, // Match the PAGE_MARGIN used in rendering
    footerHeight: 40, // Match the footer height used in rendering
    columnCount: 2 // Explicitly set column count for pagination logic
  });

  // Notify parent of page count when pages are determined
  React.useEffect(() => {
    if (!loading && pages.length > 0 && onPageCountChange) {
      onPageCountChange(pages.length);
    }
  }, [loading, pages.length, onPageCountChange]);

  // Removed debugging useEffect

  if (loading) {
    return <div>Loading...</div>;
  }

  // Strict A4 dimensions - never exceed printable boundaries
  const A4_WIDTH = 794;
  const A4_HEIGHT = 1123;
  const PAGE_MARGIN = 50;
  const MAX_CONTENT_HEIGHT = 950; // Absolute maximum to prevent overflow

  return (
    <div>
      {pages.map((page, index) => (
        <div
          key={`page-${pageNumber}-${index}`}
          className="relative bg-white border border-gray-200 mx-auto mb-4 shadow-sm print:shadow-none"
          style={{
            width: `${A4_WIDTH}px`,
            minHeight: `${A4_HEIGHT}px`,
            maxHeight: `${A4_HEIGHT}px`,
            pageBreakAfter: 'always',
            pageBreakInside: 'avoid',
            overflow: 'hidden'
          }}
        >
          {/* Content area with strict height control */}
          <div
            style={{
              padding: `${PAGE_MARGIN}px`,
              height: `${A4_HEIGHT - (PAGE_MARGIN * 2) - 40}px`,
              maxHeight: `${MAX_CONTENT_HEIGHT}px`,
              overflow: 'hidden'
            }}
            className="text-sm leading-relaxed"
          >
            <div
              className="text-sm leading-relaxed columns-2 gap-8"
              style={{
                maxHeight: `${MAX_CONTENT_HEIGHT - 20}px`,
                overflow: 'hidden',
                height: `${MAX_CONTENT_HEIGHT - 20}px`,
                lineHeight: '1.5'
              }}
              dangerouslySetInnerHTML={{ __html: page.content }}
            />
          </div>

          {/* Page number */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-500 z-10">
            {pageNumber + index}
          </div>
        </div>
      ))}
    </div>
  );
};

export { defaultFootnotes };