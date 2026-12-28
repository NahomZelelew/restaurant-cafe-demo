import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-cream">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-serif text-coffee">404</h1>
        <p className="text-coffee/60 text-lg">The page you're looking for doesn't exist.</p>
        <Link to="/" className="inline-block bg-cocoa text-cream px-8 py-4 rounded-full font-bold hover:bg-cocoa/90 transition-colors">
          Back to home
        </Link>
      </div>
    </div>
  );
}