import React from 'react';
import { Page } from '../Page';

export const Page2: React.FC = () => {
  return (
    <Page
      footnotes={['Footnote for page 2.']}
    >
      <h2 className="text-xl font-semibold mb-4">Section 1: Overview</h2>
      <p className="mb-4">
        This page provides an overview of the key points. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
      </p>
      <p>
        Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
      </p>
      <p className="mt-4">
        Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
      </p>
    </Page>
  );
};