import React from 'react';
import { ReactPaginatedContent } from '../AdvancedPaginatedContent';

interface ESGPage6Props {
  pageNumber?: number;
  footnoteStart?: number;
  footnotes?: string[];
}

const defaultFootnotes = [
  'OECD (2022) *Financing SMEs for Sustainability*, p. 44. Available at: <https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/12/financing-smes-for-sustainability_19414952/a5e94d92-en.pdf> (Accessed 3 August 2025)',
  'World Economic Forum (2025) *Fast-tracking SME sustainability could accelerate global climate targets and unlock economic value*. <https://www.weforum.org/press/2025/06/fast-tracking-sme-sustainability-could-accelerate-global-climate-targets-and-unlock-economic-value-says-new-report/> (Accessed 3 August 2025)',
  'IFRS Foundation (n.d.) *Nigeria – Jurisdictional Profile*. <https://www.ifrs.org/content/dam/ifrs/publications/sustainability-jurisdictions/pdf-profiles/nigeria-ifrs-profile.pdf> (Accessed 3 August 2025)',
  'World Economic Forum (2025) *Fast-tracking SME sustainability could accelerate global climate targets and unlock economic value*. <https://www.weforum.org/press/2025/06/fast-tracking-sme-sustainability-could-accelerate-global-climate-targets-and-unlock-economic-value-says-new-report/> (Accessed 3 August 2025)',
  'Missing footnote 5 for PwC MSME Survey reference',
  'Missing footnote 6 for "obtaining finance, finding customers and infrastructure deficits" reference'
];

export const ESGPage6: React.FC<ESGPage6Props> = ({ pageNumber, footnoteStart = 1, footnotes = defaultFootnotes }) => {
  const footnoteLink = (num: number) => `#footnote-${num}`;
  const footnoteIndex = (index: number) => footnoteStart + index - 1;

  return (
    <ReactPaginatedContent
      pageNumberStart={pageNumber}
      footnoteStart={footnoteStart}
      footnotes={footnotes}
    >
      <h4 className="font-semibold mb-2">High Uncertainty:</h4>

      <p className="mb-4">
        SMEs also operate in highly volatile markets characterised by policy
        shifts and economic instability, which the OECD identifies as "one of
        the greatest barriers" for SMEs in pursuing green initiatives<sup>
          <a
            href={footnoteLink(footnoteIndex(1))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(1)}
          </a>
        </sup>. SMEs often hesitate to invest in sustainability due to concerns about
        uncertain returns or future regulatory changes. A 2025 World Economic
        Forum (WEF) report found that 47% of manufacturing SMEs cited "policy
        uncertainty" as a significant barrier<sup>
          <a
            href={footnoteLink(footnoteIndex(2))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(2)}
          </a>
        </sup>. While Nigeria has endorsed the adoption of ISSB's IFRS S1 and S2
        standards with mandatory ESG disclosures from 2028, the phased
        implementation implies a period of voluntary adoption where clarity may
        still be developing<sup>
          <a
            href={footnoteLink(footnoteIndex(3))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(3)}
          </a>
        </sup>. Broader macroeconomic developments such as fuel subsidy removals and
        exchange rate reforms, further contribute to instability, undermining
        SMEs' ability for long-term planning, including sustainability
        investments. This "regulatory lag" fosters a "wait-and-see" mentality.
      </p>

      <p className="mb-4">
        To counter this, clear, consistent, and long-term policy signals from
        governments are critical, including a stable regulatory environment,
        well-defined incentives, and a transparent roadmap for sustainability
        integration. Furthermore, the WEF survey also highlights that 53% of
        SMEs identify competing priorities such as cost pressures and business
        expansion as the main obstacles. This suggests that even with regulatory
        clarity, immediate financial and operational constraints make long-term
        sustainability investments a lower priority<sup>
          <a
            href={footnoteLink(footnoteIndex(4))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(4)}
          </a>
        </sup>.
      </p>

      {/* Added image from bridgin_financing_gap folder */}
      <div className="my-6 flex justify-center">
        <img
          src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.41.53.png"
          alt="Internal Barriers to ESG Integration"
          className="max-w-full h-auto rounded-lg shadow-md"
        />
      </div>
      <div className="my-6 flex justify-center">
        <img
          src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.02.png"
          alt="High Uncertainty in ESG Investments"
          className="max-w-full h-auto rounded-lg shadow-md"
        />
      </div>

      <h4 className="font-semibold mb-2">Short-term Survival Focus:</h4>

      <p className="mb-4">
        Operating on tight margins, SMEs tend to prioritize immediate needs over
        long-term sustainability, often putting ESG initiatives on the back
        burner due to time and cash pressures. In practice, this means survival
        needs often supersede strategic green planning, and ESG becomes a "nice
        to have" rather than a core business priority, especially when its
        return on investment (ROI) is uncertain or indirect. PwC's MSME Survey
        2024 in Nigeria found "inadequate access to finance" as the number one
        challenge for 35% of businesses, while over 50% reported falling sales
        due to high prices and weak consumer spending power<sup>
          <a
            href={footnoteLink(footnoteIndex(5))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(5)}
          </a>
        </sup>. Other reports highlight additional pressures such as "obtaining
        finance, finding customers and infrastructure deficits"<sup>
          <a
            href={footnoteLink(footnoteIndex(6))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(6)}
          </a>
        </sup>. These factors directly explain why short-term cashflow and immediate
        survival dominate SME priorities.
      </p>

    
    </ReactPaginatedContent>
  );
};

export { defaultFootnotes };

