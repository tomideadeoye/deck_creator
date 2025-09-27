import React from 'react';
import { HybridPage } from '../HybridPage';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../ui/table';

interface ESGPage12Props {
  pageNumber?: number;
  footnoteStart?: number;
  footnotes?: string[];
  width?: number;
  height?: number;
  showFootnotes?: boolean;
}

const defaultFootnotes = [
  'See recital 14 of the Taxonomy Regulation.',
  'These disclosures are required, especially as the FIs are acting as agents of those end-investors. See recital 10 of the Taxonomy Regulation.',
  'Ibid.',
  'Established pursuant to Articles 10(3), 11(3), 12(2), 13(2), 14(2), and 15(2) of the Taxonomy Regulation',
  'The technical screening criteria are based on scientific evidence, takes into account life-cycle considerations, including existing life-cycle assessments and are update regularly. See recital 40 of the Taxonomy Regulation. Information and disclosures received from FIs and other financial market participants assist in updating the technical screening criteria.',
  'The Climate Change Act provides a framework for achieving low greenhouse gas emission (GHG), inclusive green growth and sustainable economic development through, inter alios, facilitating the mobilisation of finance and other resources necessary to ensure effective action on climate change and ensuring that private and public entities comply with stated climate change strategies, targets and National Climate Change Action Plan.'
];

export const ESGPage12: React.FC<ESGPage12Props> = ({ pageNumber, footnoteStart = 1, footnotes = defaultFootnotes, width = 794, height = 1123, showFootnotes = true }) => {
  const footnoteLink = (num: number) => `#footnote-${num}`;
  const footnoteIndex = (index: number) => footnoteStart + index - 1;

  return (
    <HybridPage
      pageNumber={pageNumber}
      footnotes={showFootnotes ? footnotes : undefined}
      footnoteStart={footnoteStart}
      components={{}}
      width={width}
      height={height}
    >
      <h3 className="text-lg font-semibold mb-3 text-blue-400">Sustainability Disclosures for the Financial Services Sector</h3>
      
      <p className="mb-4">
        FIs that provide financial products, as well as market participants that promote products with sustainability objectives are required to make comprehensive disclosures. These disclosures build end-investor confidence by clarifying the degree of sustainability investment, with most disclosure regimes placing emphasis on environmental considerations.
      </p>
      
      <p className="mb-4">
        These disclosures typically cover (i) the environmental objectives to which underlying investments contribute (ii) how and to what extent criteria for sustainable economic activities are applied, including ESG risk management and governance practices; and (iii) the extent to which sustainable products invest in activities meeting the sustainability criteria<sup><a href={footnoteLink(footnoteIndex(1))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(1)}</a></sup>.
      </p>
      
      <p className="mb-4">
        Disclosure regulations such as the SFDR and the Taxonomy Regulation impose obligations specifically on FIs, market participants, and issuers of sustainable products<sup><a href={footnoteLink(footnoteIndex(2))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(2)}</a></sup> requiring them to provide both pre-contractual and ongoing disclosures to end-investors<sup><a href={footnoteLink(footnoteIndex(3))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(3)}</a></sup>. These frameworks aim to reduce information asymmetries in the principal-agent relationship by clarifying how sustainability risks are integrated, how adverse sustainability impacts are considered, and how environmental or social characteristics are promoted<sup><a href={footnoteLink(footnoteIndex(4))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(4)}</a></sup>. They also strengthen transparency, enhance investor protection, and provide comparable benchmarks on the proportion of investments aligned with sustainable economic activities.
      </p>
      
      <p className="mb-4">
        At the EU level, regulations establish technical screening criteria regime<sup><a href={footnoteLink(footnoteIndex(5))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(5)}</a></sup> for environmental objectives, notably climate change mitigation, with provisions for regular updates to reflect evolving science and technology<sup><a href={footnoteLink(footnoteIndex(6))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(6)}</a></sup>.
      </p>
      
      <h4 className="font-semibold mb-2">Disclosure Obligations</h4>
      
      <p className="mb-4">
        Nigeria does not yet have a sustainability disclosure regime specific to the financial services sector, Section 24(1)(a) of the Climate Change Act requires private companies with more than 50 employees to adopt measures aligned with national annual carbon-emission reduction targets under the National Climate Change Action Plan<sup><a href={footnoteLink(footnoteIndex(7))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(7)}</a></sup>.
      </p>

      <p className="mb-4">
        By contrast, FMPs subject to EU laws must comply with the Sustainability Finance Disclosure Regulation and the Taxonomy Regulation (together, the "EU Disclosure Regulations")<sup><a href={footnoteLink(footnoteIndex(8))} className="text-blue-600 hover:text-blue-800">{footnoteIndex(8)}</a></sup>. The EU Disclosure Regulations require market participants to publish and maintain disclosures on their websites, covering the principal adverse impacts of investment decisions on sustainability factors and the due diligence policies applied. They also prescribe detailed pre-contractual disclosures, including environmental objectives, criteria for assessing environmentally sustainable activities, the nature and details of information to be disclosed, activities contributing to climate change mitigation, and enabling activities. Importantly, EU member states retain discretion to adopt more stringent disclosure requirements for market participants headquartered in their jurisdictions.
      </p>

      {/* Disclosure Obligations Comparison Tables */}
      <div className="my-8">
        <h3 className="text-lg font-semibold mb-4 text-blue-600">Disclosure Obligations: Nigeria vs EU</h3>

  

        {/* Nigeria vs EU Regulatory Comparison Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <Table className="text-xs">
            <TableHeader>
              <TableRow className="bg-blue-600">
                <TableHead className="font-semibold text-white text-xs">Aspect</TableHead>
                <TableHead className="font-semibold text-white text-xs">Nigeria</TableHead>
                <TableHead className="font-semibold text-white text-xs">EU</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium text-xs">Scope</TableCell>
                <TableCell className="text-xs bg-red-50">Companies {'>'}50 employees</TableCell>
                <TableCell className="text-xs bg-blue-50">All Market Participants</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-xs">Requirements</TableCell>
                <TableCell className="text-xs bg-red-50">Carbon reduction measures</TableCell>
                <TableCell className="text-xs bg-blue-50">Comprehensive ESG disclosures</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-xs">Detail Level</TableCell>
                <TableCell className="text-xs bg-red-50">Basic</TableCell>
                <TableCell className="text-xs bg-blue-50">Highly Detailed</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-xs">Enforcement</TableCell>
                <TableCell className="text-xs bg-red-50">Developing</TableCell>
                <TableCell className="text-xs bg-blue-50">Strict</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </HybridPage>
  );
};

export { defaultFootnotes };