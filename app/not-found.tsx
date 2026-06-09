import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-primary-900 px-4">
      <div className="max-w-md w-full text-center">
        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-40 w-40 rounded-full bg-primary-500/20 animate-pulse" />
          </div>
          <h1 className="relative text-9xl font-extrabold text-white opacity-20">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-2xl font-bold text-white">Page Not Found</h2>
          </div>
        </div>

        <p className="text-gray-300 mb-8">
          The page you're looking for doesn't exist or has been moved.
          <br />
          The URL might be inactive or typed incorrectly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-white text-primary-900 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Go to Homepage
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 bg-primary-800 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
