import React from 'react';
import { Page } from '../Page';

export const Page4: React.FC = () => {
  return (
    <Page
      footnotes={['Important note here.']}
    >
      <h2 className="text-xl font-semibold mb-4">Conclusions</h2>
      <p className="mb-4">
        In conclusion, the findings indicate significant improvements. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
      </p>
      <p>
        Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.
      </p>
    </Page>
  );
};