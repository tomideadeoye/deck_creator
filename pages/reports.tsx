import { Report } from '../components/reports/Report';
import { Page1 } from '../components/reports/pages/Page1';
import { Page2 } from '../components/reports/pages/Page2';
import { Page3 } from '../components/reports/pages/Page3';
import { Page4 } from '../components/reports/pages/Page4';
import { Endpage } from '../components/reports/pages/EndPage';

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">Report Editor</h1>
        <Report>
          <Page1 />
          <Page2 />
          <Page3 />
          <Page4 />
          <Endpage />
        </Report>
      </div>
    </div>
  );
}