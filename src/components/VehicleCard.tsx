import { Link } from 'react-router-dom'
import { Star, MapPin, Calendar, Gauge } from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'

interface Vehicle {
  id: string
  title: string
  image: string
  price: number
  location: string
  auctionDate: string
  condition: string
  mileage: number
  rating: number
}

interface VehicleCardProps {
  vehicle: Vehicle
}

function VehicleCard({ vehicle }: VehicleCardProps) {
  const getConditionColor = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'excellent':
        return 'bg-green-100 text-green-800'
      case 'good':
        return 'bg-blue-100 text-blue-800'
      case 'fair':
        return 'bg-yellow-100 text-yellow-800'
      case 'poor':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Link
      to={`/items/${vehicle.id}`}
      className="group block bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200 hover:border-primary-200"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={vehicle.image}
          alt={vehicle.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-3 right-3">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getConditionColor(
              vehicle.condition
            )}`}
          >
            {vehicle.condition}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium text-gray-900">{vehicle.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2 line-clamp-2">
          {vehicle.title}
        </h3>
        
        <div className="text-2xl font-bold text-primary-600 mb-3">
          {formatPrice(vehicle.price)}
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span>{vehicle.location}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span>Auction: {formatDate(vehicle.auctionDate)}</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Gauge className="w-4 h-4 text-gray-400" />
            <span>{vehicle.mileage.toLocaleString()} miles</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Bid Now</span>
            <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default VehicleCard
