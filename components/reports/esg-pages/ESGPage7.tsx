import React from 'react';
import { ReactPaginatedContent } from '../AdvancedPaginatedContent';

interface ESGPage7Props {
  pageNumber?: number;
  footnoteStart?: number;
  footnotes?: string[];
}

const defaultFootnotes = [
  'PwC Nigeria (2024) *PwC MSME Survey 2024: Available at <https://www.pwc.com/ng/en/press-room/pwc-msme-survey-2024.html> (Accessed 3 August 2025)',
  'UNCTAD (2024) *Economic Development in Africa Report 2024*. Available at: <https://unctad.org/publication/economic-development-africa-report-2024> (Accessed 3 August 2025)',
  'SSE Initiative (n.d.) *Model Guidance for SMEs to Integrate Sustainable Business Practices: A Template for Exchanges*. Available at: <https://sseinitiative.org/sites/sseinitiative/files/publications-files/model-guidance-for-smes-to-integrate-sustainable-business-practices-a-template-for-exchanges.pdf> (Accessed 3 August 2025)',
  'We Mean Business Coalition (n.d.) *84% of SMEs Have Not Received Any Financial Incentives to Reduce Emissions*. Available at: <https://esgnews.com/84-of-smes-have-not-received-any-financial-incentives-to-reduce-emissions-reveals-we-mean-business-report/> (Accessed 3 August 2025)',
  'Missing footnote 5 for UNDP-backed program reference'
];

export const ESGPage7: React.FC<ESGPage7Props> = ({ pageNumber, footnoteStart = 1, footnotes = defaultFootnotes }) => {
  const footnoteLink = (num: number) => `#footnote-${num}`;
  const footnoteIndex = (index: number) => footnoteStart + index - 1;

  return (
    <ReactPaginatedContent
      pageNumberStart={pageNumber}
      footnoteStart={footnoteStart}
      footnotes={footnotes}
    >
      <p className="mb-4">
        For sustainability to gain traction in this context, it must be
        positioned as a pathway to immediate and tangible benefits, such as
        clear cost savings (e.g., through energy efficiency), entry into new
        markets, or resilience against economic and climate shocks. The high
        upfront costs for sustainability initiatives combined with limited
        financing options reinforce the perception of ESG as unaffordable.
        Addressing this requires financial products and support mechanisms
        reduce initial cost barriers, including grants, concessional loans, or
        blended finance models that de-risk early investments and demonstrate
        rapid, visible returns.
      </p>
      {/* Added image from bridgin_financing_gap folder */}
      <div className="my-6 flex justify-center">
        <img
          src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.26.png"
          alt="Fragmented Information Landscape"
          className="max-w-full h-auto rounded-lg shadow-md"
        />
      </div>
      {/* Added image from bridgin_financing_gap folder */}
      <div className="my-6 flex justify-center">
        <img
          src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.41.png"
          alt="Fragmented Information Landscape"
          className="max-w-full h-auto rounded-lg shadow-md"
        />
      </div>
      {/* Added image from bridgin_financing_gap folder */}
      <div className="my-6 flex justify-center">
        <img
          src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.42.51.png"
          alt="Environmental Considerations in Manufacturing"
          className="max-w-full h-auto rounded-lg shadow-md"
        />
      </div>
      <h3 className="text-lg font-semibold mb-3 text-blue-400">
        External Barriers
      </h3>

      <p className="mb-4">
        Beyond these internal limitations, SMEs are also constrained by systemic
        factors within the broader ESG and financial ecosystem. These external
        forces lie outside the direct control of the SME yet significantly
        impact their ability to adopt sustainable practices and secure green
        financing.
      </p>

      <h4 className="font-semibold mb-2">Weak ESG Ecosystem:</h4>

      <p className="mb-4">
        The broader support infrastructure for SMEs in the ESG space is
        significantly underdeveloped. Most markets lack sufficient SME-focused
        ESG scores, certifications, or verifiers<sup>
          <a
            href={footnoteLink(footnoteIndex(1))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(1)}
          </a>
        </sup>. This leaves proactive SMEs unable to effectively "highlight their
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

      <h4 className="font-semibold mb-2">Sparse Incentives:</h4>

      <p className="mb-4">
        Public incentives for SME "greening" remain limited and inconsistent.
        Surveys show that 52% of SMEs consider the lack of government policies
        or incentives a key obstacle to climate action, while 84% report
        receiving no emissions-reduction subsidies<sup>
          <a
            href={footnoteLink(footnoteIndex(2))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(2)}
          </a>
        </sup>. While governments are enacting sustainable finance policies (e.g.,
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
        for three ventures<sup>
          <a
            href={footnoteLink(footnoteIndex(3))}
            className="text-blue-600 hover:text-blue-800"
          >
            {footnoteIndex(3)}
          </a>
        </sup>. This mismatch illustrates how most bankable, sustainability-aligned
        SMEs cannot easily tap into available green or SDG-linked financing,
        often leaving them with standard lending at higher rates. Closing this
        gap requires strong "pull" factors—targeted tax reliefs, concessional
        financing and non-financial incentives, beyond mere "push" regulations,
        to make sustainability an immediate business advantage, rather than just
        another compliance burden.
      </p>

      {/* Added image from bridgin_financing_gap folder after Sparse Incentives section */}
      <div className="my-6 flex justify-center">
        <img
          src="/bridgin_financing_gap/Screenshot 2025-09-26 at 09.43.40.png"
          alt="Governance Challenges and Opportunities"
          className="max-w-full h-auto rounded-lg shadow-md"
        />
      </div>
    </ReactPaginatedContent>
  );
};

export { defaultFootnotes };

