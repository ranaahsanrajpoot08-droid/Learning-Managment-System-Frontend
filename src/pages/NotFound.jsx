import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center text-center p-6">
      <div>
        <h1 className="text-6xl font-bold text-primary-600">404</h1>
        <p className="mt-2 text-slate-500">Page not found</p>
        <Link to="/" className="btn-primary mt-6">Go Home</Link>
      </div>
    </div>
  );
}