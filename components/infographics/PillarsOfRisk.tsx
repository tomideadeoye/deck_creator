import React from 'react';
import { Leaf, Users, Landmark, Gavel } from 'lucide-react';
import { InfographicContainer, KeyInsight, Pillar } from './helpers';

export const PillarsOfRisk: React.FC = () => (
  <InfographicContainer title="The Pillars of ESG Risk">
    <div className="grid grid-cols-3 gap-4 text-center relative pt-12">
      <Pillar
        icon={<Leaf className="text-[#0099ce]" />}
        title="Environmental"
        items={["Physical Risks", "Transition Risks"]}
      />
      <Pillar
        icon={<Users className="text-[#0099ce]" />}
        title="Social"
        items={["Labor Practices", "Community Relations"]}
      />
      <Pillar
        icon={<Landmark className="text-[#0099ce]" />}
        title="Governance"
        items={["Poor Controls", "Lack of Transparency"]}
      />
    </div>
    <div className="mt-[-10px] h-16 bg-[#002060] rounded-lg flex justify-center items-center text-white text-lg font-bold">
      <Gavel size={24} className="mr-3" />
      Foundation: Cross-Cutting Litigation Risk
    </div>
    <KeyInsight text="These three pillars form the structure of ESG risk assessment, all resting on a foundation of potential legal and liability challenges." />
  </InfographicContainer>
);