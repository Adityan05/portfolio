import Link from "next/link";

// app/not-found.js
export default function notfound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-3xl font-bold mb-2">404 - Page Not Found</h1>
      <p className="text-gray-500 mb-4">
        Looks like you&apos;re lost. Let&apos;s get you back home!
      </p>
      <Link
        href="/"
        title="Go to Homepage"
        className="text-blue-500 hover:underline hover:text-blue-700 transition"
      >
        Go to Home
      </Link>
    </div>
  );
}
