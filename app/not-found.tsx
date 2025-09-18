import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-m2p-green via-m2p-green-dark to-emerald-600 flex items-center justify-center">
      <div className="text-center text-white max-w-md mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-9xl font-bold mb-4">404</h1>
          <h2 className="text-3xl font-bold mb-4">Page Not Found</h2>
          <p className="text-xl text-white/80 mb-8">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
        
        <Link 
          href="/"
          className="inline-block bg-white text-m2p-green px-8 py-4 rounded-xl font-bold text-lg hover:bg-m2p-pale-green transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
