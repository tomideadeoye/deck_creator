import React from 'react';
import { Page } from '../Page';
import { Badge, Card, CardContent } from '../../ui';
import { Avatar, AvatarImage, AvatarFallback } from '../../ui/Avatar';
import { reportData } from '../../../data';
import { Contact } from '../../../types';

interface CoverPageProps {
  pageNumber?: number;
}

export const CoverPage: React.FC<CoverPageProps> = ({ pageNumber }) => {
  const contacts = reportData.contacts || [];

  return (
    <Page pageNumber={pageNumber} useColumns={false}>
      <div className="relative w-full h-full flex flex-col justify-center items-center px-8">
        <Card className="w-full h-full bg-white/95 backdrop-blur-sm shadow-xl border-0">
          <CardContent className="p-8 h-full flex flex-col justify-between">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-3xl font-bold text-blue-600 mb-4 tracking-wide">
                bridging the financing divide
              </h1>
              <div className="w-32 h-1 bg-blue-600 mx-auto mb-6"></div>
            </div>

            {/* Title */}
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 leading-tight">
                demand and supply-side constraints facing nigerian small and medium-sized enterprises (smes)
              </h2>
            </div>

            {/* Cover Image */}
            <div className="w-full flex-grow mb-8 flex items-center justify-center">
              <img 
                src="/bridgin_financing_gap/sme.png" 
                alt="SME Financing Gap" 
                className="w-full h-full object-contain rounded-lg shadow-lg"
              />
            </div>

            {/* Authors and Footer */}
            <div>
              {/* Authors */}
              <div className="text-center mb-8">
                <h3 className="text-lg font-medium text-gray-700 mb-4">Prepared by:</h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {contacts.map((contact: Contact) => (
                    <div key={contact.email} className="flex items-center">
                      <Avatar className="w-6 h-6 mr-2 ring-1 ring-blue-200">
                        <AvatarImage src={contact.image} alt={contact.name} />
                        <AvatarFallback className="bg-gradient-to-br from-blue-400 to-blue-600 text-white text-xs font-semibold">
                          {contact.name.split(' ').map((n: string) => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <Badge className="text-sm px-3 py-1 bg-blue-100 text-blue-800 hover:bg-blue-200">
                        {contact.linkedinUrl ? (
                          <a
                            href={contact.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center hover:text-blue-600 transition-colors"
                          >
                            {contact.name}
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1.5 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                            </svg>
                          </a>
                        ) : (
                          <span>{contact.name}</span>
                        )}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date and Footer */}
              <div className="text-center">
                <p className="text-lg text-gray-500 mb-4">September 2025</p>
                <p className="text-sm text-gray-400">ESG Finance Research Report</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Page>
  );
};