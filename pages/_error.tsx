import React from 'react';

interface ErrorProps {
  statusCode?: number;
}

const Error: React.FC<ErrorProps> = ({ statusCode }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">
            {statusCode || 'Error'}
          </h1>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            {statusCode === 404 ? 'Page Not Found' : 'Something went wrong'}
          </h2>
          <p className="text-gray-500 mb-6">
            {statusCode === 404
              ? 'The page you are looking for does not exist.'
              : 'An unexpected error occurred. Please try again later.'}
          </p>
          <a
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
};

// Extend the component to include getInitialProps
interface ErrorComponent extends React.FC<ErrorProps> {
  getInitialProps?: (context: any) => Promise<ErrorProps>;
}

const ErrorComponent: ErrorComponent = Error;

ErrorComponent.getInitialProps = async ({ res, err }: any): Promise<ErrorProps> => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default ErrorComponent;