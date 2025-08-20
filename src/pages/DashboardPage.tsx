import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Car, 
  Clock, 
  Star,
  Eye,
  Heart,
  Settings,
  LogOut
} from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface DashboardStats {
  totalBids: number
  activeBids: number
  wonAuctions: number
  totalSpent: number
  savedVehicles: number
  watchlistCount: number
}

interface RecentActivity {
  id: string
  type: 'bid' | 'win' | 'watch' | 'save'
  vehicleTitle: string
  amount?: number
  timestamp: string
  status: 'pending' | 'completed' | 'cancelled'
}

function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalBids: 0,
    activeBids: 0,
    wonAuctions: 0,
    totalSpent: 0,
    savedVehicles: 0,
    watchlistCount: 0,
  })

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with API call
    const mockStats: DashboardStats = {
      totalBids: 45,
      activeBids: 8,
      wonAuctions: 12,
      totalSpent: 125000,
      savedVehicles: 23,
      watchlistCount: 15,
    }

    const mockActivity: RecentActivity[] = [
      {
        id: '1',
        type: 'bid',
        vehicleTitle: '2020 BMW X5 xDrive40i',
        amount: 45000,
        timestamp: '2024-01-15T10:30:00Z',
        status: 'pending',
      },
      {
        id: '2',
        type: 'win',
        vehicleTitle: '2019 Mercedes-Benz C-Class',
        amount: 38000,
        timestamp: '2024-01-14T15:45:00Z',
        status: 'completed',
      },
      {
        id: '3',
        type: 'watch',
        vehicleTitle: '2021 Audi A4 Premium Plus',
        timestamp: '2024-01-13T09:20:00Z',
        status: 'pending',
      },
      {
        id: '4',
        type: 'save',
        vehicleTitle: '2018 Lexus RX 350',
        timestamp: '2024-01-12T14:15:00Z',
        status: 'completed',
      },
    ]

    setTimeout(() => {
      setStats(mockStats)
      setRecentActivity(mockActivity)
      setLoading(false)
    }, 1000)
  }, [])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'bid':
        return <DollarSign className="w-5 h-5 text-blue-500" />
      case 'win':
        return <Star className="w-5 h-5 text-green-500" />
      case 'watch':
        return <Eye className="w-5 h-5 text-yellow-500" />
      case 'save':
        return <Heart className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'bid':
        return 'bg-blue-50 border-blue-200'
      case 'win':
        return 'bg-green-50 border-green-200'
      case 'watch':
        return 'bg-yellow-50 border-yellow-200'
      case 'save':
        return 'bg-red-50 border-red-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your account.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Bids</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalBids}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600">+12% from last month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
                  <Car className="w-5 h-5 text-green-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Won Auctions</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.wonAuctions}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600">+8% from last month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-100 rounded-md flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Spent</p>
                <p className="text-2xl font-semibold text-gray-900">{formatPrice(stats.totalSpent)}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
              <span className="text-red-600">-5% from last month</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-100 rounded-md flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Bids</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.activeBids}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-600">Currently bidding on</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-red-100 rounded-md flex items-center justify-center">
                  <Heart className="w-5 h-5 text-red-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Saved Vehicles</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.savedVehicles}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-600">In your favorites</span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-indigo-100 rounded-md flex items-center justify-center">
                  <Eye className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Watchlist</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.watchlistCount}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <span className="text-gray-600">Vehicles you're watching</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className={`flex items-center p-4 rounded-lg border ${getActivityColor(activity.type)}`}
                >
                  <div className="flex-shrink-0">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.type === 'bid' && `Bid $${activity.amount?.toLocaleString()} on`}
                      {activity.type === 'win' && `Won auction for`}
                      {activity.type === 'watch' && `Added to watchlist`}
                      {activity.type === 'save' && `Saved vehicle`}
                      {' '}{activity.vehicleTitle}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatTimestamp(activity.timestamp)}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        activity.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : activity.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                to="/activity"
                className="text-primary-600 hover:text-primary-500 font-medium"
              >
                View all activity →
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/items"
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition-shadow"
          >
            <Car className="w-8 h-8 text-primary-600 mx-auto mb-3" />
            <h3 className="font-medium text-gray-900">Browse Vehicles</h3>
            <p className="text-sm text-gray-600 mt-1">Find your next vehicle</p>
          </Link>

          <Link
            to="/watchlist"
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition-shadow"
          >
            <Eye className="w-8 h-8 text-primary-600 mx-auto mb-3" />
            <h3 className="font-medium text-gray-900">Watchlist</h3>
            <p className="text-sm text-gray-600 mt-1">Track favorite vehicles</p>
          </Link>

          <Link
            to="/bids"
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition-shadow"
          >
            <DollarSign className="w-8 h-8 text-primary-600 mx-auto mb-3" />
            <h3 className="font-medium text-gray-900">My Bids</h3>
            <p className="text-sm text-gray-600 mt-1">Manage your bids</p>
          </Link>

          <Link
            to="/profile"
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition-shadow"
          >
            <Settings className="w-8 h-8 text-primary-600 mx-auto mb-3" />
            <h3 className="font-medium text-gray-900">Settings</h3>
            <p className="text-sm text-gray-600 mt-1">Manage your account</p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
