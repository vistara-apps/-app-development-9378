import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Wrench, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  User,
  Calendar,
  MapPin,
  Phone,
  Star,
  Filter
} from 'lucide-react'

export default function Maintenance() {
  const [activeTab, setActiveTab] = useState('requests')
  const [filterStatus, setFilterStatus] = useState('all')

  const maintenanceRequests = [
    {
      id: 1,
      title: 'Kitchen Faucet Leaking',
      description: 'The kitchen faucet has been dripping continuously for 2 days. Water pressure seems low.',
      tenant: 'Sarah Johnson',
      unit: '4B',
      property: 'Sunset Apartments',
      priority: 'high',
      status: 'in-progress',
      category: 'plumbing',
      createdAt: '2024-01-15T10:30:00',
      assignedVendor: 'Quick Fix Plumbing',
      estimatedCost: 150,
      photos: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop']
    },
    {
      id: 2,
      title: 'AC Unit Not Cooling',
      description: 'Air conditioning unit in living room stopped working yesterday evening.',
      tenant: 'Michael Chen',
      unit: '2A',
      property: 'Downtown Lofts',
      priority: 'urgent',
      status: 'open',
      category: 'hvac',
      createdAt: '2024-01-14T16:45:00',
      assignedVendor: null,
      estimatedCost: null,
      photos: []
    },
    {
      id: 3,
      title: 'Bathroom Light Fixture',
      description: 'Light fixture in master bathroom is flickering and sometimes goes out completely.',
      tenant: 'Emma Rodriguez',
      unit: '1C',
      property: 'Garden View Condos',
      priority: 'medium',
      status: 'completed',
      category: 'electrical',
      createdAt: '2024-01-13T09:15:00',
      assignedVendor: 'Elite Electrical',
      estimatedCost: 85,
      completedAt: '2024-01-14T14:30:00',
      photos: []
    },
    {
      id: 4,
      title: 'Dishwasher Making Noise',
      description: 'Dishwasher makes loud grinding noise during wash cycle. Still cleans dishes.',
      tenant: 'David Kim',
      unit: '3A',
      property: 'Metro Heights',
      priority: 'low',
      status: 'scheduled',
      category: 'appliances',
      createdAt: '2024-01-12T11:20:00',
      assignedVendor: 'Appliance Pro Services',
      estimatedCost: 120,
      scheduledDate: '2024-01-18T10:00:00',
      photos: []
    }
  ]

  const vendors = [
    {
      id: 1,
      name: 'Quick Fix Plumbing',
      specialties: ['Plumbing', 'Water Heaters'],
      rating: 4.8,
      phone: '(555) 123-4567',
      responseTime: '2 hours',
      priceRange: '$$'
    },
    {
      id: 2,
      name: 'Elite Electrical',
      specialties: ['Electrical', 'Lighting'],
      rating: 4.9,
      phone: '(555) 234-5678',
      responseTime: '4 hours',
      priceRange: '$$$'
    },
    {
      id: 3,
      name: 'Climate Control HVAC',
      specialties: ['HVAC', 'Air Conditioning'],
      rating: 4.7,
      phone: '(555) 345-6789',
      responseTime: '6 hours',
      priceRange: '$$'
    },
    {
      id: 4,
      name: 'Appliance Pro Services',
      specialties: ['Appliances', 'Kitchen'],
      rating: 4.6,
      phone: '(555) 456-7890',
      responseTime: '1 day',
      priceRange: '$'
    }
  ]

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800'
      case 'high':
        return 'bg-orange-100 text-orange-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'in-progress':
        return <Wrench className="h-5 w-5 text-blue-500" />
      case 'scheduled':
        return <Calendar className="h-5 w-5 text-purple-500" />
      case 'open':
        return <Clock className="h-5 w-5 text-yellow-500" />
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      case 'scheduled':
        return 'bg-purple-100 text-purple-800'
      case 'open':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredRequests = filterStatus === 'all' 
    ? maintenanceRequests 
    : maintenanceRequests.filter(req => req.status === filterStatus)

  const stats = {
    total: maintenanceRequests.length,
    open: maintenanceRequests.filter(r => r.status === 'open').length,
    inProgress: maintenanceRequests.filter(r => r.status === 'in-progress').length,
    completed: maintenanceRequests.filter(r => r.status === 'completed').length,
    avgResponseTime: '4.2 hours',
    totalCost: maintenanceRequests.reduce((sum, req) => sum + (req.estimatedCost || 0), 0)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/dashboard" className="p-2 text-gray-400 hover:text-gray-600">
                <ArrowLeft className="h-5 w-5" />
              </Link>
              <h1 className="text-2xl font-semibold text-gray-900">Intelligent Maintenance</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </button>
              <button className="btn-primary">
                + New Request
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Requests</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Wrench className="h-8 w-8 text-primary" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Open Requests</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.open}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Response</p>
                <p className="text-2xl font-bold text-gray-900">{stats.avgResponseTime}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('requests')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'requests'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Maintenance Requests
              </button>
              <button
                onClick={() => setActiveTab('vendors')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'vendors'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Vendor Management
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'analytics'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Predictive Analytics
              </button>
            </nav>
          </div>
        </div>

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['all', 'open', 'in-progress', 'scheduled', 'completed'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === status
                      ? 'bg-primary text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>

            {/* Requests List */}
            <div className="space-y-4">
              {filteredRequests.map((request) => (
                <div key={request.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{request.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{request.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <User className="h-4 w-4" />
                              <span>{request.tenant}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>{request.property} - Unit {request.unit}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{new Date(request.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getPriorityColor(request.priority)}`}>
                            {request.priority}
                          </span>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(request.status)}
                            <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                              {request.status.replace('-', ' ')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {request.assignedVendor && (
                        <div className="mb-3 p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Wrench className="h-4 w-4 text-blue-600" />
                              <span className="text-sm font-medium text-blue-800">
                                Assigned to: {request.assignedVendor}
                              </span>
                            </div>
                            {request.estimatedCost && (
                              <span className="text-sm font-medium text-blue-800">
                                Est. Cost: ${request.estimatedCost}
                              </span>
                            )}
                          </div>
                          {request.scheduledDate && (
                            <p className="text-xs text-blue-600 mt-1">
                              Scheduled: {new Date(request.scheduledDate).toLocaleString()}
                            </p>
                          )}
                        </div>
                      )}

                      {request.photos.length > 0 && (
                        <div className="flex space-x-2 mb-3">
                          {request.photos.map((photo, index) => (
                            <img 
                              key={index} 
                              src={photo} 
                              alt={`Issue ${index + 1}`} 
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col space-y-2 sm:space-y-0 sm:space-x-2 lg:space-x-0 lg:space-y-2">
                      {request.status === 'open' && (
                        <button className="btn-primary text-sm">Assign Vendor</button>
                      )}
                      {request.status === 'in-progress' && (
                        <button className="btn-secondary text-sm">Update Status</button>
                      )}
                      {request.status === 'completed' && (
                        <button className="btn-outline text-sm">View Report</button>
                      )}
                      <button className="btn-outline text-sm">Contact Tenant</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Vendors Tab */}
        {activeTab === 'vendors' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.map((vendor) => (
                <div key={vendor.id} className="card hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{vendor.name}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < Math.floor(vendor.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">{vendor.rating}</span>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-600">{vendor.priceRange}</span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Specialties</p>
                      <div className="flex flex-wrap gap-1">
                        {vendor.specialties.map((specialty, index) => (
                          <span key={index} className="inline-flex px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Response Time</span>
                      <span className="font-medium">{vendor.responseTime}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{vendor.phone}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex space-x-2">
                      <button className="btn-primary text-sm flex-1">Assign Job</button>
                      <button className="btn-outline text-sm">Contact</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Trends</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">HVAC Issues</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                      </div>
                      <span className="text-sm font-medium">35%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Plumbing</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: '28%' }}></div>
                      </div>
                      <span className="text-sm font-medium">28%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Electrical</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                      </div>
                      <span className="text-sm font-medium">20%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Appliances</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '17%' }}></div>
                      </div>
                      <span className="text-sm font-medium">17%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Predictive Alerts</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                      <span className="font-medium text-yellow-800">HVAC Filter Due</span>
                    </div>
                    <p className="text-sm text-yellow-700 mt-1">
                      Units 2A, 3B, 4C require filter replacement within 2 weeks
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                      <span className="font-medium text-orange-800">Water Heater Maintenance</span>
                    </div>
                    <p className="text-sm text-orange-700 mt-1">
                      Building A water heater due for annual inspection
                    </p>
                  </div>
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                      <span className="font-medium text-red-800">Potential Issue</span>
                    </div>
                    <p className="text-sm text-red-700 mt-1">
                      Unusual energy usage pattern detected in Unit 1A
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost Analysis</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary">${stats.totalCost.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Total Monthly Spend</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">${(stats.totalCost * 0.15).toFixed(0)}</p>
                  <p className="text-sm text-gray-600">Savings from Predictive</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-accent">4.2</p>
                  <p className="text-sm text-gray-600">Avg Response Time (hrs)</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}