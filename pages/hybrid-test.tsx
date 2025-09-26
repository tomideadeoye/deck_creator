import React from 'react';
import { AwarenessToActionChasm } from '../components/reports/esg-components';

export default function HybridTest() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Hybrid Component Test</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Awareness to Action Chasm Component</h2>
        <AwarenessToActionChasm />
      </div>
    </div>
  );
}