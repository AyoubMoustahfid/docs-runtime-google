"use client"

import { Button } from "@/components/ui/button";
import { AlertTriangleIcon } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage = ({ error, reset }: ErrorPageProps) => {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-6 p-4">
      <div className="text-center space-y-4 max-w-md">
        <div className="flex justify-center">
          <div className="bg-rose-100 p-3 rounded-full">
            <AlertTriangleIcon className="size-10 text-rose-600" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-900">
            Something went wrong
          </h2>
          <p className="text-gray-600">
            {error.message || "An unexpected error occurred"}
          </p>
          {error.digest && (
            <p className="text-xs text-gray-500">Error digest: {error.digest}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-x-3">
        <Button
          onClick={reset}
          className="font-medium px-6"
        >
          Try again
        </Button>
        <Button
          asChild
          variant="ghost"
          className="font-medium"
        >
          <Link href="/">Go back home</Link>
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage;