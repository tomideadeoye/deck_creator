import React from 'react';
import { HybridPage } from '../HybridPage';
import { Card, CardContent } from '../../ui';

interface IntroductionPageProps {
  pageNumber: number;
  footnoteStart?: number;
  width?: number;
  height?: number;
}

export const IntroductionPage: React.FC<IntroductionPageProps> = ({
  pageNumber,
  footnoteStart = 1,
  width = 794,
  height = 1123
}) => {
  const content = (
    <div className="space-y-6">
      <h1 className="text-xl font-bold mb-4 text-blue-600">
        Bridging the ESG Finance Gap: Demand and Supply-Side Constraints Facing Nigerian Small and Medium-Sized Enterprises (SMEs)
      </h1>

      <h2 className="text-xl font-semibold mb-3 mt-6 text-blue-500">Introduction</h2>

      <p className="mb-4">
        Small and Medium-sized Enterprises (SMEs) form the backbone of economies globally, driving inclusive growth, job creation, poverty reduction, and innovation. Worldwide, SMEs make up around 90% of businesses and contribute over 50% of global GDP<sup><a href={`#footnote-${footnoteStart}`} className="text-blue-600 hover:text-blue-800">1</a></sup>. The impact is even more pronounced in Africa, where they represent over 90% of all businesses and provide nearly 80% of total employment<sup><a href={`#footnote-${footnoteStart + 1}`} className="text-blue-600 hover:text-blue-800">2</a></sup>. In Nigeria, SMEs account for 96% of all businesses, contribute 48% to national GDP, and employ about half of the country's workforce<sup><a href={`#footnote-${footnoteStart + 2}`} className="text-blue-600 hover:text-blue-800">3</a></sup>.
      </p>

      <Card className="bg-blue-50 border-blue-200 max-w-md mx-auto my-8">
        <CardContent className="p-4">
          <p className="text-center font-bold text-blue-600 mb-2">The Undeniable Engine: SME Economic Impact</p>
          <div className="grid grid-cols-2 grid-rows-2 gap-2 -mt-4">
            <div className="col-span-2 row-span-1 bg-white p-2 rounded-lg text-center flex flex-col justify-center items-center">
              <p className="text-5xl font-black text-[#002060]">96%</p>
              <p className="text-lg font-medium text-slate-600">of all Nigerian Businesses</p>
            </div>
            <div className="col-span-1 row-span-1 bg-white p-2 rounded-lg text-center flex flex-col justify-center items-center">
              <p className="text-3xl font-bold text-[#002060]">48%</p>
              <p className="text-sm text-slate-500">of National GDP</p>
            </div>
            <div className="col-span-1 row-span-1 bg-white p-2 rounded-lg text-center flex flex-col justify-center items-center">
              <p className="text-3xl font-bold text-[#002060]">50%</p>
              <p className="text-sm text-slate-500">of National Workforce</p>
            </div>
          </div>
          <p className="text-center text-sm text-slate-500 mt-2">This immense scale establishes SMEs not as a niche, but as the core of Nigeria's economic landscape, making their stability crucial.</p>
        </CardContent>
      </Card>

      <Card className="bg-green-50 border-green-200 max-w-md mx-auto my-6">
        <CardContent className="p-4">
          <p className="text-center text-green-600 font-medium">ESG Finance Gap Analysis</p>
        </CardContent>
      </Card>

      <p className="mb-4">
        As a dominant force, SMEs are well-positioned to shape environmental, social, and governance (ESG) outcomes through their operations, workforce practices, and governance structures. Although individual SMEs have relatively modest operations, their collective environmental impact is substantial, particularly in terms of cumulative carbon emissions. On the social front, SME businesses often fall short in addressing labour standards, inequality concerns, or broader community development. For instance, Nigeria's recent minimum wage increased from ₦30,000 to ₦70,000<sup><a href={`#footnote-${footnoteStart + 3}`} className="text-blue-600 hover:text-blue-800">4</a></sup> has not been widely adopted in the SME sector due to affordability concerns or weak enforcement. In addition, structured corporate social responsibility initiatives are largely absent, even at a small scale.
      </p>

      <p className="mb-4">
        From a governance perspective, many SMEs operate informally or semi-formally, with limited or no internal structure to support for decision-making, financial transparency, accountability, or regulatory compliance. This weak governance framework often leads to mismanagement, business fragility, and ultimately financial collapse. Considering that SMEs account for the majority of employment in Nigeria, such failures contribute significantly to rising unemployment and economic instability.
      </p>
    </div>
  );

  return (
    <HybridPage
      key={`introduction-${pageNumber}`}
      pageNumber={pageNumber}
      components={{}}
      footnotes={undefined}
      footnoteStart={footnoteStart}
      useColumns={true}
      width={width}
      height={height}
    >
      {content}
    </HybridPage>
  );
};