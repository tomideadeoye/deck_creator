import React from 'react';
import { HybridPage } from '../HybridPage';

interface IndustrializationPageProps {
  pageNumber: number;
  footnoteStart?: number;
  width?: number;
  height?: number;
}

export const IndustrializationPage: React.FC<IndustrializationPageProps> = ({
  pageNumber,
  footnoteStart = 1,
  width = 794,
  height = 1123
}) => {
  const content = `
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
        src="/bridgin_financing_gap/three_pillars_of_esg_risk.png"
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
  `;

  return (
    <HybridPage
      key={`industrialization-${pageNumber}`}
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