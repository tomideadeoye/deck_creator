import React from 'react';
import { ReactPaginatedContent } from '../AdvancedPaginatedContent';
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
}

const defaultFootnotes = [
  'See recital 14 of the Taxonomy Regulation.',
  'These disclosures are required, especially as the FIs are acting as agents of those end-investors. See recital 10 of the Taxonomy Regulation.',
  'Ibid.',
  'Established pursuant to Articles 10(3), 11(3), 12(2), 13(2), 14(2), and 15(2) of the Taxonomy Regulation',
  'The technical screening criteria are based on scientific evidence, takes into account life-cycle considerations, including existing life-cycle assessments and are update regularly. See recital 40 of the Taxonomy Regulation. Information and disclosures received from FIs and other financial market participants assist in updating the technical screening criteria.',
  'The Climate Change Act provides a framework for achieving low greenhouse gas emission (GHG), inclusive green growth and sustainable economic development through, inter alios, facilitating the mobilisation of finance and other resources necessary to ensure effective action on climate change and ensuring that private and public entities comply with stated climate change strategies, targets and National Climate Change Action Plan.'
];

export const ESGPage12: React.FC<ESGPage12Props> = ({ pageNumber, footnoteStart, footnotes = defaultFootnotes }) => {
  const footnoteLink = (num: number) => `#footnote-${num}`;

  return (
    <ReactPaginatedContent
      pageNumberStart={pageNumber}
      footnoteStart={footnoteStart}
      footnotes={footnotes}
    >
      <h3 className="text-lg font-semibold mb-3 text-blue-400">Sustainability Disclosures for the Financial Services Sector</h3>
      
      <p className="mb-4">
        FIs that provide financial products, as well as market participants that promote products with sustainability objectives are required to make comprehensive disclosures. These disclosures build end-investor confidence by clarifying the degree of sustainability investment, with most disclosure regimes placing emphasis on environmental considerations.
      </p>
      
      <p className="mb-4">
        These disclosures typically cover (i) the environmental objectives to which underlying investments contribute (ii) how and to what extent criteria for sustainable economic activities are applied, including ESG risk management and governance practices; and (iii) the extent to which sustainable products invest in activities meeting the sustainability criteria<sup><a href={footnoteLink(48)} className="text-blue-600 hover:text-blue-800">48</a></sup>.
      </p>
      
      <p className="mb-4">
        Disclosure regulations such as the SFDR and the Taxonomy Regulation impose obligations specifically on FIs, market participants, and issuers of sustainable products<sup><a href={footnoteLink(49)} className="text-blue-600 hover:text-blue-800">49</a></sup> requiring them to provide both pre-contractual and ongoing disclosures to end-investors<sup><a href={footnoteLink(50)} className="text-blue-600 hover:text-blue-800">50</a></sup>. These frameworks aim to reduce information asymmetries in the principal-agent relationship by clarifying how sustainability risks are integrated, how adverse sustainability impacts are considered, and how environmental or social characteristics are promoted<sup><a href={footnoteLink(51)} className="text-blue-600 hover:text-blue-800">51</a></sup>. They also strengthen transparency, enhance investor protection, and provide comparable benchmarks on the proportion of investments aligned with sustainable economic activities.
      </p>
      
      <p className="mb-4">
        At the EU level, regulations establish technical screening criteria regime<sup><a href={footnoteLink(52)} className="text-blue-600 hover:text-blue-800">52</a></sup> for environmental objectives, notably climate change mitigation, with provisions for regular updates to reflect evolving science and technology<sup><a href={footnoteLink(53)} className="text-blue-600 hover:text-blue-800">53</a></sup>.
      </p>
      
      <h4 className="font-semibold mb-2">Disclosure Obligations</h4>
      
      <p className="mb-4">
        Nigeria does not yet have a sustainability disclosure regime specific to the financial services sector, Section 24(1)(a) of the Climate Change Act requires private companies with more than 50 employees to adopt measures aligned with national annual carbon-emission reduction targets under the National Climate Change Action Plan<sup><a href={footnoteLink(54)} className="text-blue-600 hover:text-blue-800">54</a></sup>.
      </p>

      <p className="mb-4">
        By contrast, FMPs subject to EU laws must comply with the Sustainability Finance Disclosure Regulation and the Taxonomy Regulation (together, the "**EU Disclosure Regulations**")<sup><a href={footnoteLink(55)} className="text-blue-600 hover:text-blue-800">55</a></sup>. The EU Disclosure Regulations require market participants to publish and maintain disclosures on their websites, covering the principal adverse impacts of investment decisions on sustainability factors and the due diligence policies applied<sup><a href={footnoteLink(56)} className="text-blue-600 hover:text-blue-800">56</a></sup>. They also prescribe detailed pre-contractual disclosures<sup><a href={footnoteLink(57)} className="text-blue-600 hover:text-blue-800">57</a></sup>, including environmental objectives<sup><a href={footnoteLink(58)} className="text-blue-600 hover:text-blue-800">58</a></sup>, criteria for assessing environmentally sustainable activities<sup><a href={footnoteLink(59)} className="text-blue-600 hover:text-blue-800">59</a></sup>, the nature and details of information to be disclosed<sup><a href={footnoteLink(60)} className="text-blue-600 hover:text-blue-800">60</a></sup>, activities contributing to climate change mitigation<sup><a href={footnoteLink(61)} className="text-blue-600 hover:text-blue-800">61</a></sup>, and enabling activities<sup><a href={footnoteLink(62)} className="text-blue-600 hover:text-blue-800">62</a></sup>. Importantly, EU member states retain discretion to adopt more stringent disclosure requirements for market participants headquartered in their jurisdictions<sup><a href={footnoteLink(63)} className="text-blue-600 hover:text-blue-800">63</a></sup>.
      </p>

      {/* Disclosure Obligations Comparison Tables */}
      <div className="my-8">
        <h3 className="text-lg font-semibold mb-4 text-blue-600">Disclosure Obligations: Nigeria vs EU</h3>

        {/* Demand-Side vs Supply-Side Challenges Table */}
        <div className="mb-6">
          <Table className="text-xs border-gray-300">
            <TableHeader>
              <TableRow className="border-b border-gray-300">
                <TableHead className="text-left font-medium text-gray-800 py-2">Demand-Side Challenges (SMEs)</TableHead>
                <TableHead className="text-left font-medium text-gray-800 py-2">Supply-Side Challenges (Financial Institutions)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="border-b border-gray-200">
                <TableCell className="align-top py-2 text-gray-700">Lack of ESG-related data/metrics</TableCell>
                <TableCell className="align-top py-2 text-gray-700">Frameworks designed for large corporates</TableCell>
              </TableRow>
              <TableRow className="border-b border-gray-200">
                <TableCell className="align-top py-2 text-gray-700">No clear/applicable ESG standards</TableCell>
                <TableCell className="align-top py-2 text-gray-700">Do not consider SME-specific constraints</TableCell>
              </TableRow>
              <TableRow className="border-b border-gray-200">
                <TableCell className="align-top py-2 text-gray-700">Limited knowledge/capacity for ESG integration</TableCell>
                <TableCell className="align-top py-2 text-gray-700">Too complex, rigid, or inaccessible products</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="align-top py-2 text-gray-700">Few technical resources for ESG reporting</TableCell>
                <TableCell className="align-top py-2 text-gray-700">Dependence on reliable data SMEs lack</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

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
                <TableCell className="text-xs">Companies {'>'}50 employees</TableCell>
                <TableCell className="text-xs">All Market Participants</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-xs">Requirements</TableCell>
                <TableCell className="text-xs">Carbon reduction measures</TableCell>
                <TableCell className="text-xs">Comprehensive ESG disclosures</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-xs">Detail Level</TableCell>
                <TableCell className="text-xs">Basic</TableCell>
                <TableCell className="text-xs">Highly Detailed</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium text-xs">Enforcement</TableCell>
                <TableCell className="text-xs">Developing</TableCell>
                <TableCell className="text-xs">Strict</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </ReactPaginatedContent>
  );
};

export { defaultFootnotes };


