import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/ui/Card';
import { ModernCard, ModernCardHeader, ModernCardTitle, ModernCardDescription, ModernCardContent, ModernCardFooter } from '../components/ui/modern-card';
import Button from '../components/ui/Button';

const CardDemo = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">Modern Card Components</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Original Card */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-center">Original Card</h2>
          <Card className="w-full">
            <CardHeader className="p-4">
              <CardTitle className="text-base">Card Title</CardTitle>
              <CardDescription className="text-xs">Card Description</CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <p className="text-gray-600 text-sm">This is the original card component with a clean, minimal design.</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button variant="ghost" className="text-xs px-2 py-1">Get Started</Button>
            </CardFooter>
          </Card>
        </div>
        
        {/* Modern Card */}
        <div>
          <h2 className="text-lg font-semibold mb-3 text-center">Modern Card</h2>
          <ModernCard className="w-full">
            <ModernCardHeader className="p-4">
              <ModernCardTitle className="text-base">Modern Card Title</ModernCardTitle>
              <ModernCardDescription className="text-xs">Modern Card Description</ModernCardDescription>
            </ModernCardHeader>
            <ModernCardContent className="p-4 pt-0">
              <p className="text-gray-600 text-sm">This is the modern card component with enhanced visual design.</p>
            </ModernCardContent>
            <ModernCardFooter className="p-4 pt-0">
              <Button variant="ghost" className="text-xs px-2 py-1">Get Started</Button>
            </ModernCardFooter>
          </ModernCard>
        </div>
      </div>
      
      {/* Multiple Modern Cards - Compact Version */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4 text-center">Compact Card Variations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ModernCard gradient={true} className="p-0">
            <ModernCardContent className="p-4">
              <h3 className="font-medium text-sm mb-1">Gradient Card</h3>
              <p className="text-gray-600 text-xs">Subtle gradient background.</p>
            </ModernCardContent>
          </ModernCard>
          
          <ModernCard hoverEffect={false} className="p-0">
            <ModernCardContent className="p-4">
              <h3 className="font-medium text-sm mb-1">No Hover</h3>
              <p className="text-gray-600 text-xs">Static appearance.</p>
            </ModernCardContent>
          </ModernCard>
          
          <ModernCard border={false} className="p-0">
            <ModernCardContent className="p-4">
              <h3 className="font-medium text-sm mb-1">No Border</h3>
              <p className="text-gray-600 text-xs">Seamless integration.</p>
            </ModernCardContent>
          </ModernCard>
        </div>
      </div>
      
      {/* Features List - Compact */}
      <div className="mt-8 bg-blue-50 p-4 rounded-lg">
        <h2 className="text-lg font-semibold mb-3">Modern Card Features</h2>
        <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
          <li>Subtle hover animations</li>
          <li>Optional gradient backgrounds</li>
          <li>Customizable border options</li>
          <li>Backdrop blur effect</li>
          <li>Consistent spacing</li>
        </ul>
      </div>
    </div>
  );
};

export default CardDemo;