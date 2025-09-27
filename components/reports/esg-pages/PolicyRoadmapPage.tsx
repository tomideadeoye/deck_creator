import React from 'react';
import { HybridPage } from '../HybridPage';

interface PolicyRoadmapPageProps {
  pageNumber: number;
  footnoteStart?: number;
  width?: number;
  height?: number;
}

export const PolicyRoadmapPage: React.FC<PolicyRoadmapPageProps> = ({
  pageNumber,
  footnoteStart = 1,
  width = 794,
  height = 1123
}) => {
  const content = `
    <div class="my-4">
      <h3 class="text-lg font-semibold mb-4 text-blue-600">ESG Policy Implementation Roadmap</h3>
      <div class="bg-white p-6 rounded-lg shadow-md">
        <div class="timeline-container">
          <div class="timeline-item">
            <div class="timeline-marker completed">24</div>
            <div class="timeline-content">
              <h4>Initial Assessment</h4>
              <p>Baseline ESG evaluation completed</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker in-progress">25</div>
            <div class="timeline-content">
              <h4>Capacity Building</h4>
              <p>Training programs launched for 500 SMEs</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker planned">26</div>
            <div class="timeline-content">
              <h4>Regulatory Framework</h4>
              <p>New ESG disclosure requirements implemented</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker planned">27</div>
            <div class="timeline-content">
              <h4>Funding Mechanisms</h4>
              <p>Sustainable finance instruments deployed</p>
            </div>
          </div>
          <div class="timeline-item">
            <div class="timeline-marker planned">28</div>
            <div class="timeline-content">
              <h4>Full Compliance</h4>
              <p>Achieve 80% ESG compliance across sectors</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  return (
    <HybridPage
      key={`policy-roadmap-${pageNumber}`}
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