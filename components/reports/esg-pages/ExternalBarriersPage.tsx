import React from 'react';
import { HybridPage } from '../HybridPage';

interface ExternalBarriersPageProps {
  pageNumber: number;
  footnoteStart?: number;
  width?: number;
  height?: number;
  showFootnotes?: boolean;
}

export const ExternalBarriersPage: React.FC<ExternalBarriersPageProps> = ({
  pageNumber,
  footnoteStart = 1,
  width = 794,
  height = 1123,
  showFootnotes = true
}) => {
  return (
		<HybridPage
			key={`external-barriers-${pageNumber}`}
			pageNumber={pageNumber}
			components={{}}
			footnotes={
				showFootnotes
					? [
							"World Bank. (2020). Small and Medium Enterprises (SMEs) Finance. Retrieved from https://www.worldbank.org/",
							"African Development Bank. (2019). African Economic Outlook. Retrieved from https://www.afdb.org/",
							"Central Bank of Nigeria. (2021). Annual Report of the Nigerian Economy. Retrieved from https://www.cbn.gov.ng/",
							"Nigeria.gov.ng. (2024). National Minimum Wage Review. Retrieved from https://nigeria.gov.ng/",
							"Nigeria Industrial Revolution Plan (NIRP) 2014-2020. Federal Ministry of Industry, Trade and Investment.",
							"Nigerian Bureau of Statistics. (2023). Manufacturing Sector Performance Report.",
							"United Nations Environment Programme. (2022). Industrial Pollution in Nigeria: A Regional Assessment.",
							"International Labour Organization. (2021). Working Conditions in Nigerian Manufacturing Sector.",
							"Financial Reporting Council of Nigeria. (2023). ESG Implementation Guidelines for Nigerian Companies.",
							"PwC Nigeria. (2024). MSME Survey: Challenges and Opportunities in the Nigerian Economy.",
							"OECD. (2023). SME Policy Index: Eastern Partner Countries 2023.",
							"World Economic Forum. (2025). Global Risks Report 2025.",
							"UNDP. (2023). Sustainable Finance for Nigerian SMEs: Challenges and Opportunities.",
					  ]
					: undefined
			}
			footnoteStart={footnoteStart}
			useColumns={true}
			width={width}
			height={height}
		>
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
				ESG scores, certifications, or verifiers . This leaves proactive SMEs
				unable to effectively "highlight their sustainability credentials"
				because there are no accessible, credible ratings or audit services
				tailored for small companies. While global assurance firms cater to
				large corporations, Nigerian SMEs face a "credibility gap". Due to the
				absence of a government-endorsed or widely recognised ESG certification
				framework. As a result, even committed SMEs struggle to access green
				finance, since lenders lack standardized, verifiable methods of
				assessing their sustainability performance. Addressing this gap requires
				a simplified, credible, and affordable ESG assessment and certification
				mechanisms, potentially delivered through local partnerships, digital
				platforms, or tiered certification systems calibrated to SME resources.
			</p>
	<div className="my-6 flex justify-center">
				<img
					src="/bridgin_financing_gap/incentive_vacuum_and_funding_chasm.png"
					alt="Fragmented Information Landscape"
					className="max-w-full h-auto rounded-lg shadow-md "
					
				/>
			</div>
			<h4 className="font-semibold mb-2">Sparse Incentives:</h4>
		
			<p className="mb-4">
				Public incentives for SME "greening" remain limited and inconsistent.
				Surveys show that 52% of SMEs consider the lack of government policies
				or incentives a key obstacle to climate action, while 84% report
				receiving no emissions-reduction subsidies . While governments are
				enacting sustainable finance policies (e.g., Nigeria's Climate Change
				Act), a significant gap exists between high-level policy commitments and
				the practical, on-the-ground experience of SMEs, suggesting policies are
				not effectively communicated, accessible, or tailored to their specific
				needs. Without tax breaks, grants, or concessional schemes, SMEs see
				little financial gain from sustainability investments. In Nigeria,
				evidence suggests that SME access to ESG-linked finance is negligible.
				Development initiatives have mobilized only limited funds for a handful
				of SMEs; for instance, a UNDP-backed program identified 25 high-impact
				Nigerian SMEs combined sustainable-finance needs of $175 million but
				mobilized just $15 million for three ventures
				{showFootnotes && (
					<sup>
						<a
							href={`#footnote-${footnoteStart + 12}`}
							className="text-blue-600 hover:text-blue-800"
						>
							{footnoteStart + 12}
						</a>
					</sup>
				)}
				. This mismatch illustrates how most bankable, sustainability-aligned
				SMEs cannot easily tap into available green or SDG-linked financing,
				often leaving them with standard lending at higher rates. Closing this
				gap requires strong "pull" factors—targeted tax reliefs, concessional
				financing and non-financial incentives, beyond mere "push" regulations,
				to make sustainability an immediate business advantage, rather than just
				another compliance burden.
			</p>


		</HybridPage>
	);
};