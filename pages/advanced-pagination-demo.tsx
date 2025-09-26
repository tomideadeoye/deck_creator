import React from 'react';
import { AdvancedPaginatedContent } from '../components/reports/AdvancedPaginatedContent';

const AdvancedPaginationDemo = () => {
  const sampleContent = `
    <h1 class="text-2xl font-bold mb-4 text-blue-600">Advanced Pagination Demo</h1>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Introduction to Advanced Pagination</h2>

    <p class="mb-4">
      This page demonstrates the advanced pagination system that automatically breaks content across multiple pages while maintaining proper formatting and footnote placement.
    </p>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">How It Works</h2>

    <p class="mb-4">
      The advanced pagination system uses a sophisticated algorithm to break content at appropriate points, ensuring that:
    </p>

    <ul class="list-disc pl-6 mb-4">
      <li>Content flows naturally across pages</li>
      <li>Footnotes appear only on the last page</li>
      <li>Page breaks occur at logical points</li>
      <li>Formatting is preserved across page boundaries</li>
    </ul>

    <p class="mb-4">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Detailed Implementation</h2>

    <p class="mb-4">
      Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
    </p>

    <p class="mb-4">
      Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur.
    </p>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">More Content for Testing</h2>

    <p class="mb-4">
      At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.
    </p>

    <p class="mb-4">
      Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
    </p>

    <p class="mb-4">
      Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    </p>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Extended Content Section</h2>

    <p class="mb-4">
      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
    </p>

    <p class="mb-4">
      Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.
    </p>

    <p class="mb-4">
      Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?
    </p>

    <h2 class="text-xl font-semibold mb-3 mt-6 text-blue-500">Final Content Section</h2>

    <p class="mb-4">
      At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
    </p>

    <p class="mb-4">
      Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.
    </p>
  `;

  const sampleFootnotes = [
    'First footnote for testing purposes.',
    'Second footnote with a longer text to test how the system handles varying footnote lengths.',
    'Third footnote to ensure our pagination system works correctly with multiple footnotes.',
    'World Bank SME Finance. Available at <https://www.worldbank.org/en/topic/smefinance> (Accessed 3 August 2025)'
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Advanced Pagination Demo</h1>
      <p className="mb-6">
        This page demonstrates the advanced pagination system that automatically breaks content across multiple pages.
      </p>
      
      <div className="bg-gray-100 p-4 rounded mb-6">
        <h2 className="text-xl font-semibold mb-2">Features:</h2>
        <ul className="list-disc pl-6">
          <li>Automatic content breaking across pages</li>
          <li>Footnotes appear only on the last page</li>
          <li>Preserved formatting across page boundaries</li>
          <li>Dynamic height calculation</li>
          <li>Print-friendly layout</li>
        </ul>
      </div>
      
      <AdvancedPaginatedContent 
        content={sampleContent}
        footnotes={sampleFootnotes}
        footnoteStart={1}
      />
    </div>
  );
};

export default AdvancedPaginationDemo;