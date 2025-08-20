import { Link } from 'react-router-dom'
import { ArrowRight, Star, MapPin, Calendar } from 'lucide-react'
import VehicleCard from '@/components/VehicleCard'

function HomePage() {
  // Mock data for featured vehicles
  const featuredVehicles = [
    {
      id: '1',
      title: '2020 BMW X5 xDrive40i',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop',
      price: 45000,
      location: 'Los Angeles, CA',
      auctionDate: '2024-01-15',
      condition: 'Excellent',
      mileage: 25000,
      rating: 4.8,
    },
    {
      id: '2',
      title: '2019 Mercedes-Benz C-Class',
      image: 'https://images.unsplash.com/photo-1618843479618-39b0c8b0c8c1?w=400&h=300&fit=crop',
      price: 38000,
      location: 'Miami, FL',
      auctionDate: '2024-01-18',
      condition: 'Good',
      mileage: 32000,
      rating: 4.6,
    },
    {
      id: '3',
      title: '2021 Audi A4 Premium Plus',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop',
      price: 42000,
      location: 'Chicago, IL',
      auctionDate: '2024-01-20',
      condition: 'Excellent',
      mileage: 18000,
      rating: 4.9,
    },
    {
      id: '4',
      title: '2018 Lexus RX 350',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
      price: 35000,
      location: 'Dallas, TX',
      auctionDate: '2024-01-22',
      condition: 'Good',
      mileage: 45000,
      rating: 4.7,
    },
  ]

  const stats = [
    { label: 'Vehicles Sold', value: '50,000+' },
    { label: 'Happy Customers', value: '25,000+' },
    { label: 'Years Experience', value: '15+' },
    { label: 'Countries Served', value: '20+' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Premium Vehicle
                <span className="text-primary-400 block">Auctions</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Discover exceptional vehicles at unbeatable prices. Join thousands of satisfied customers 
                who trust us for quality, transparency, and value in every auction.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/items"
                  className="btn-primary px-8 py-4 text-lg font-semibold inline-flex items-center group"
                >
                  Browse Vehicles
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="btn-outline px-8 py-4 text-lg font-semibold border-white text-white hover:bg-white hover:text-gray-900"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-20">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop"
                  alt="Luxury vehicle showcase"
                  className="rounded-lg shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-lg p-4 shadow-lg">
                <div className="flex items-center space-x-2 text-gray-900">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">4.9/5</span>
                  <span className="text-sm text-gray-600">Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Vehicles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hand-picked vehicles with exceptional quality and competitive pricing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/items"
              className="btn-primary px-8 py-3 text-lg font-semibold inline-flex items-center group"
            >
              View All Vehicles
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to get started with vehicle auctions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Browse & Select',
                description: 'Explore our extensive inventory of quality vehicles and find the perfect match for your needs.',
                icon: '🔍',
              },
              {
                step: '02',
                title: 'Bid & Win',
                description: 'Participate in live auctions with real-time bidding and secure your vehicle at the best price.',
                icon: '🏆',
              },
              {
                step: '03',
                title: 'Complete Purchase',
                description: 'Finalize your purchase with secure payment and arrange transportation to your location.',
                icon: '🚚',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <div className="text-sm text-primary-600 font-semibold mb-2">{item.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Bidding?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of satisfied customers and discover exceptional vehicles at unbeatable prices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="btn bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Create Account
            </Link>
            <Link
              to="/items"
              className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg font-semibold"
            >
              Browse Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
