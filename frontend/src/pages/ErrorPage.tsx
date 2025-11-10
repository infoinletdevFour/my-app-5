import React from 'react';
import { useRouteError, useNavigate } from 'react-router-dom';
import { AlertCircle, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ErrorPage: React.FC = () => {
  const error = useRouteError() as any;
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <AlertCircle className="w-16 h-16 text-destructive mb-4" />
      <h1 className="text-4xl font-bold mb-2">Oops!</h1>
      <h2 className="text-2xl font-semibold mb-4">Something went wrong</h2>
      <p className="text-muted-foreground mb-2">
        {error?.statusText || error?.message || 'An unexpected error occurred'}
      </p>
      {process.env.NODE_ENV === 'development' && error?.stack && (
        <pre className="text-xs text-muted-foreground bg-muted p-4 rounded-md max-w-2xl overflow-auto mt-4">
          {error.stack}
        </pre>
      )}
      <div className="flex gap-4 mt-6">
        <Button onClick={() => navigate(-1)} variant="outline">
          Go Back
        </Button>
        <Button onClick={() => navigate('/')}>
          <Home className="w-4 h-4 mr-2" />
          Go Home
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage;