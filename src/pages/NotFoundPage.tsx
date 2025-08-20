import { Link } from 'react-router-dom'
import { Home, Search, ArrowLeft } from 'lucide-react'

function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <div className="text-9xl font-bold text-primary-600 mb-4">404</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-lg text-gray-600 mb-8">
            Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or you entered the wrong URL.
          </p>
          
          <div className="space-y-4">
            <Link
              to="/"
              className="btn-primary px-8 py-3 text-lg font-semibold inline-flex items-center"
            >
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Link>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/items"
                className="btn-outline px-6 py-3 text-lg font-semibold inline-flex items-center"
              >
                <Search className="w-5 h-5 mr-2" />
                Browse Vehicles
              </Link>
              
              <button
                onClick={() => window.history.back()}
                className="btn-outline px-6 py-3 text-lg font-semibold inline-flex items-center"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Go Back
              </button>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-500 mb-2">Need help? Contact our support team</p>
            <Link
              to="/contact"
              className="text-primary-600 hover:text-primary-500 font-medium"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
