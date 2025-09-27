import React from 'react';
import { HybridPage } from '../HybridPage';

interface ExternalBarriersPageProps {
  pageNumber: number;
  footnoteStart?: number;
  width?: number;
  height?: number;
}

export const ExternalBarriersPage: React.FC<ExternalBarriersPageProps> = ({
  pageNumber,
  footnoteStart = 1,
  width = 794,
  height = 1123
}) => {
  const content = `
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
        src="/bridgin_financing_gap/litigation_risk_theme.png"
        alt="Governance Challenges and Opportunities"
        class="max-w-full h-auto rounded-lg shadow-md"
      />
    </div>
  `;

  return (
    <HybridPage
      key={`external-barriers-${pageNumber}`}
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