import React from 'react';
import { Page } from '../Page';

export const Page3: React.FC = () => {
  return (
    <Page>
      <h2 className="text-xl font-semibold mb-4">Data Analysis</h2>
      <p className="mb-4">
        Here we present the data analysis results. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti.
      </p>
      <p>
        Quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
      </p>
      <p className="mt-4">
        Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.
      </p>
    </Page>
  );
};