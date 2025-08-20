import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  MapPin, 
  Calendar, 
  Gauge, 
  Star, 
  Heart, 
  Share2, 
  Eye,
  Clock,
  DollarSign,
  Car,
  Users,
  AlertCircle
} from 'lucide-react'
import { formatPrice, formatDate } from '@/lib/utils'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

interface VehicleDetails {
  id: string
  title: string
  images: string[]
  price: number
  currentBid: number
  minBid: number
  location: string
  auctionDate: string
  condition: string
  mileage: number
  rating: number
  make: string
  model: string
  year: number
  category: string
  description: string
  features: string[]
  specifications: Record<string, string>
  seller: {
    name: string
    rating: number
    totalSales: number
  }
  bids: {
    count: number
    lastBid: string
    bidders: number
  }
}

function ItemDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [vehicle, setVehicle] = useState<VehicleDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [bidAmount, setBidAmount] = useState('')
  const [isWatching, setIsWatching] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [showBidModal, setShowBidModal] = useState(false)

  useEffect(() => {
    // Mock data - replace with API call
    const mockVehicle: VehicleDetails = {
      id: '1',
      title: '2020 BMW X5 xDrive40i',
      images: [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
      ],
      price: 45000,
      currentBid: 42000,
      minBid: 500,
      location: 'Los Angeles, CA',
      auctionDate: '2024-01-15T18:00:00Z',
      condition: 'Excellent',
      mileage: 25000,
      rating: 4.8,
      make: 'BMW',
      model: 'X5',
      year: 2020,
      category: 'SUV',
      description: 'This 2020 BMW X5 xDrive40i is in excellent condition with only 25,000 miles. Features include premium leather interior, panoramic sunroof, advanced driver assistance systems, and the powerful 3.0L turbocharged inline-6 engine. Well-maintained with full service history.',
      features: [
        'Premium Leather Interior',
        'Panoramic Sunroof',
        'Advanced Driver Assistance',
        '3.0L Turbocharged I6 Engine',
        'xDrive All-Wheel Drive',
        '20" Alloy Wheels',
        'Heated & Ventilated Seats',
        'Harman Kardon Sound System'
      ],
      specifications: {
        'Engine': '3.0L Turbocharged I6',
        'Transmission': '8-Speed Automatic',
        'Drivetrain': 'AWD',
        'Fuel Type': 'Gasoline',
        'Exterior Color': 'Alpine White',
        'Interior Color': 'Black',
        'VIN': '5UXCR6C54LL123456',
        'Title Status': 'Clean'
      },
      seller: {
        name: 'Premium Auto Auctions',
        rating: 4.9,
        totalSales: 1250
      },
      bids: {
        count: 23,
        lastBid: '2024-01-14T15:30:00Z',
        bidders: 8
      }
    }

    setTimeout(() => {
      setVehicle(mockVehicle)
      setLoading(false)
    }, 1000)
  }, [id])

  const handleBid = () => {
    if (!bidAmount || parseFloat(bidAmount) <= vehicle!.currentBid) return
    
    // Mock bid submission
    console.log('Submitting bid:', bidAmount)
    setShowBidModal(false)
    setBidAmount('')
  }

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

  const getTimeUntilAuction = (auctionDate: string) => {
    const now = new Date()
    const auction = new Date(auctionDate)
    const diff = auction.getTime() - now.getTime()
    
    if (diff <= 0) return 'Auction ended'
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    
    if (days > 0) return `${days}d ${hours}h ${minutes}m`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Vehicle not found</h2>
          <p className="text-gray-600 mb-4">The vehicle you're looking for doesn't exist.</p>
          <Link to="/items" className="btn-primary">
            Browse Vehicles
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/" className="text-gray-500 hover:text-gray-700">Home</Link>
            </li>
            <li>
              <span className="text-gray-400 mx-2">/</span>
            </li>
            <li>
              <Link to="/items" className="text-gray-500 hover:text-gray-700">Vehicles</Link>
            </li>
            <li>
              <span className="text-gray-400 mx-2">/</span>
            </li>
            <li className="text-gray-900 font-medium">{vehicle.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <div className="aspect-w-16 aspect-h-9 mb-4">
                <img
                  src={vehicle.images[selectedImage]}
                  alt={vehicle.title}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {vehicle.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-w-1 aspect-h-1 rounded-lg overflow-hidden ${
                      selectedImage === index ? 'ring-2 ring-primary-500' : ''
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${vehicle.title} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Vehicle Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{vehicle.title}</h1>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{vehicle.year}</div>
                  <div className="text-sm text-gray-600">Year</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{vehicle.mileage.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Miles</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{vehicle.rating}</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600">{vehicle.bids.count}</div>
                  <div className="text-sm text-gray-600">Bids</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(vehicle.condition)}`}>
                  {vehicle.condition}
                </span>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  {vehicle.location}
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  {formatDate(vehicle.auctionDate)}
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">{vehicle.description}</p>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {vehicle.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Specifications */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(vehicle.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600 font-medium">{key}</span>
                      <span className="text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Seller Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Seller Information</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Car className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{vehicle.seller.name}</div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                      {vehicle.seller.rating} ({vehicle.seller.totalSales} sales)
                    </div>
                  </div>
                </div>
                <button className="btn-outline px-4 py-2 text-sm">
                  Contact Seller
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Auction Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6 sticky top-24">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  {formatPrice(vehicle.currentBid)}
                </div>
                <div className="text-sm text-gray-600">Current Bid</div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Starting Price:</span>
                  <span className="font-medium">{formatPrice(vehicle.price)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Minimum Bid:</span>
                  <span className="font-medium">{formatPrice(vehicle.minBid)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Bids:</span>
                  <span className="font-medium">{vehicle.bids.count}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Bidders:</span>
                  <span className="font-medium">{vehicle.bids.bidders}</span>
                </div>
              </div>

              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center text-yellow-800">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">Auction ends in:</span>
                </div>
                <div className="text-2xl font-bold text-yellow-800 mt-2">
                  {getTimeUntilAuction(vehicle.auctionDate)}
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setShowBidModal(true)}
                  className="w-full btn-primary py-3 text-lg font-semibold"
                >
                  Place Bid
                </button>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => setIsWatching(!isWatching)}
                    className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md border transition-colors ${
                      isWatching
                        ? 'bg-yellow-50 border-yellow-300 text-yellow-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    {isWatching ? 'Watching' : 'Watch'}
                  </button>
                  
                  <button
                    onClick={() => setIsSaved(!isSaved)}
                    className={`flex-1 flex items-center justify-center py-2 px-4 rounded-md border transition-colors ${
                      isSaved
                        ? 'bg-red-50 border-red-300 text-red-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                    {isSaved ? 'Saved' : 'Save'}
                  </button>
                </div>

                <button className="w-full btn-outline py-2">
                  <Share2 className="w-4 h-4 mr-2 inline" />
                  Share
                </button>
              </div>
            </div>

            {/* Recent Bids */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Bids</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
                    <span className="font-medium">Bidder***123</span>
                  </div>
                  <span className="text-primary-600 font-semibold">$42,000</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
                    <span className="font-medium">Bidder***456</span>
                  </div>
                  <span className="text-primary-600 font-semibold">$41,500</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full mr-3"></div>
                    <span className="font-medium">Bidder***789</span>
                  </div>
                  <span className="text-primary-600 font-semibold">$41,000</span>
                </div>
              </div>
              <div className="mt-4 text-center">
                <button className="text-primary-600 hover:text-primary-500 text-sm font-medium">
                  View All Bids →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bid Modal */}
      {showBidModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Place Your Bid</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bid Amount
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  min={vehicle.currentBid + vehicle.minBid}
                  step="100"
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder={`Minimum: $${(vehicle.currentBid + vehicle.minBid).toLocaleString()}`}
                />
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Minimum bid: ${(vehicle.currentBid + vehicle.minBid).toLocaleString()}
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowBidModal(false)}
                className="flex-1 btn-outline py-2"
              >
                Cancel
              </button>
              <button
                onClick={handleBid}
                disabled={!bidAmount || parseFloat(bidAmount) <= vehicle.currentBid}
                className="flex-1 btn-primary py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Place Bid
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ItemDetailPage
