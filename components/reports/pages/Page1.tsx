import React from 'react';
import { Page } from '../Page';

export const Page1: React.FC = () => {
  return (
    <Page
      footnotes={['This is the first footnote.', 'Second footnote for page 1.']}
    >
      <h1 className="text-2xl font-bold mb-4">Report Title</h1>
      <p className="mb-4">
        This is the first page of the report. It contains introductory content.
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <p>
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      </p>
      <p className="mt-4">
        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </Page>
  );
};