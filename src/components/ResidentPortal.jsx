import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  MessageCircle, 
  FileText, 
  Wrench, 
  Calendar,
  CreditCard,
  Home,
  Bell,
  User,
  Upload,
  CheckCircle,
  Clock
} from 'lucide-react'

export default function ResidentPortal() {
  const [activeTab, setActiveTab] = useState('dashboard')

  // Mock resident data
  const resident = {
    name: 'Sarah Johnson',
    unit: '4B',
    property: 'Sunset Apartments',
    leaseEnd: '2024-12-31',
    rentAmount: 2500,
    nextPaymentDue: '2024-02-01',
    balance: 0
  }

  const messages = [
    {
      id: 1,
      from: 'Property Management',
      subject: 'Monthly Newsletter - January 2024',
      date: '2024-01-15',
      unread: true,
      preview: 'Check out what\'s happening this month in our community...'
    },
    {
      id: 2,
      from: 'Maintenance Team',
      subject: 'Kitchen Faucet Repair - Scheduled',
      date: '2024-01-14',
      unread: false,
      preview: 'Your maintenance request has been scheduled for tomorrow...'
    },
    {
      id: 3,
      from: 'Property Management',
      subject: 'Rent Receipt - December 2023',
      date: '2024-01-01',
      unread: false,
      preview: 'Thank you for your payment. Your receipt is attached...'
    }
  ]

  const maintenanceRequests = [
    {
      id: 1,
      title: 'Kitchen Faucet Leaking',
      status: 'in-progress',
      date: '2024-01-15',
      priority: 'high',
      vendor: 'Quick Fix Plumbing',
      scheduledDate: '2024-01-16T10:00:00'
    },
    {
      id: 2,
      title: 'Bathroom Light Flickering',
      status: 'completed',
      date: '2024-01-10',
      priority: 'medium',
      vendor: 'Elite Electrical',
      completedDate: '2024-01-12T14:30:00'
    }
  ]

  const documents = [
    { name: 'Lease Agreement', type: 'PDF', date: '2024-01-01', size: '2.4 MB' },
    { name: 'Move-in Checklist', type: 'PDF', date: '2024-01-01', size: '1.2 MB' },
    { name: 'Rent Receipt - December', type: 'PDF', date: '2023-12-01', size: '156 KB' },
    { name: 'Insurance Requirements', type: 'PDF', date: '2024-01-01', size: '890 KB' }
  ]

  const amenities = [
    { name: 'Fitness Center', available: true, hours: '6 AM - 10 PM' },
    { name: 'Pool', available: true, hours: '8 AM - 8 PM' },
    { name: 'Community Room', available: false, hours: 'By Reservation' },
    { name: 'Business Center', available: true, hours: '24/7' }
  ]

  const paymentHistory = [
    { date: '2024-01-01', amount: 2500, method: 'ACH', status: 'completed' },
    { date: '2023-12-01', amount: 2500, method: 'ACH', status: 'completed' },
    { date: '2023-11-01', amount: 2500, method: 'Credit Card', status: 'completed' },
    { date: '2023-10-01', amount: 2500, method: 'ACH', status: 'completed' }
  ]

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
              <h1 className="text-2xl font-semibold text-gray-900">Resident Portal</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Bell className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">SJ</span>
                </div>
                <span className="text-sm font-medium text-gray-700">{resident.name}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="card">
              <div className="space-y-1">
                {[
                  { id: 'dashboard', label: 'Dashboard', icon: Home },
                  { id: 'messages', label: 'Messages', icon: MessageCircle },
                  { id: 'maintenance', label: 'Maintenance', icon: Wrench },
                  { id: 'payments', label: 'Payments', icon: CreditCard },
                  { id: 'documents', label: 'Documents', icon: FileText },
                  { id: 'amenities', label: 'Amenities', icon: Calendar },
                  { id: 'profile', label: 'Profile', icon: User }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === item.id
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <>
                {/* Welcome Section */}
                <div className="card">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                      <Home className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Welcome back, {resident.name}!</h2>
                      <p className="text-gray-600">{resident.property} - Unit {resident.unit}</p>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="card">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Next Payment Due</p>
                        <p className="text-lg font-bold text-gray-900">{resident.nextPaymentDue}</p>
                      </div>
                      <Calendar className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="card">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Monthly Rent</p>
                        <p className="text-lg font-bold text-gray-900">${resident.rentAmount}</p>
                      </div>
                      <CreditCard className="h-8 w-8 text-green-500" />
                    </div>
                  </div>
                  <div className="card">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Account Balance</p>
                        <p className="text-lg font-bold text-green-600">${resident.balance}</p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-500" />
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Messages</h3>
                    <div className="space-y-3">
                      {messages.slice(0, 3).map((message) => (
                        <div key={message.id} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">{message.subject}</p>
                              <p className="text-sm text-gray-600">{message.preview}</p>
                              <p className="text-xs text-gray-500 mt-1">{message.date}</p>
                            </div>
                            {message.unread && (
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Requests</h3>
                    <div className="space-y-3">
                      {maintenanceRequests.slice(0, 3).map((request) => (
                        <div key={request.id} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-gray-900">{request.title}</p>
                              <p className="text-sm text-gray-600">
                                {request.status === 'completed' ? 'Completed' : 'In Progress'}
                              </p>
                            </div>
                            <div className={`w-3 h-3 rounded-full ${
                              request.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
                            }`}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Messages Tab */}
            {activeTab === 'messages' && (
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Messages</h3>
                  <button className="btn-primary">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    New Message
                  </button>
                </div>
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={`p-4 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                      message.unread ? 'border-primary bg-blue-50' : 'border-gray-200'
                    }`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <p className="font-medium text-gray-900">{message.from}</p>
                            {message.unread && (
                              <span className="inline-flex px-2 py-1 text-xs bg-primary text-white rounded-full">
                                New
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-medium text-gray-700 mt-1">{message.subject}</p>
                          <p className="text-sm text-gray-600 mt-1">{message.preview}</p>
                        </div>
                        <span className="text-sm text-gray-500">{message.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Maintenance Tab */}
            {activeTab === 'maintenance' && (
              <div className="space-y-6">
                <div className="card">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Maintenance Requests</h3>
                    <button className="btn-primary">
                      <Wrench className="h-4 w-4 mr-2" />
                      New Request
                    </button>
                  </div>
                  <div className="space-y-4">
                    {maintenanceRequests.map((request) => (
                      <div key={request.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium text-gray-900">{request.title}</h4>
                              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                                request.status === 'completed' 
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {request.status.replace('-', ' ')}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              Submitted: {request.date}
                            </p>
                            {request.vendor && (
                              <p className="text-sm text-gray-600">
                                Assigned to: {request.vendor}
                              </p>
                            )}
                            {request.scheduledDate && (
                              <p className="text-sm text-blue-600">
                                Scheduled: {new Date(request.scheduledDate).toLocaleString()}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center">
                            {request.status === 'completed' ? (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            ) : (
                              <Clock className="h-5 w-5 text-yellow-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Request Form */}
                <div className="card">
                  <h4 className="font-semibold text-gray-900 mb-4">Submit New Request</h4>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Issue Type</label>
                      <select className="input-field">
                        <option>Plumbing</option>
                        <option>Electrical</option>
                        <option>HVAC</option>
                        <option>Appliances</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        rows={4}
                        placeholder="Please describe the issue in detail..."
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                      <select className="input-field">
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Urgent</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Photos (optional)</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                      </div>
                    </div>
                    <button type="submit" className="btn-primary">
                      Submit Request
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Payments Tab */}
            {activeTab === 'payments' && (
              <div className="space-y-6">
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Make Payment</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Amount Due</p>
                      <p className="text-3xl font-bold text-gray-900">${resident.rentAmount}</p>
                      <p className="text-sm text-gray-600 mt-1">Due: {resident.nextPaymentDue}</p>
                    </div>
                    <div className="space-y-3">
                      <button className="w-full btn-primary">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Pay with Saved Card
                      </button>
                      <button className="w-full btn-outline">
                        Add New Payment Method
                      </button>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h4 className="font-semibold text-gray-900 mb-4">Payment History</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Method</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paymentHistory.map((payment, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 text-sm text-gray-900">{payment.date}</td>
                            <td className="px-6 py-4 text-sm text-gray-900">${payment.amount}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{payment.method}</td>
                            <td className="px-6 py-4">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                                {payment.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Documents</h3>
                <div className="space-y-4">
                  {documents.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <FileText className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{doc.name}</p>
                          <p className="text-sm text-gray-600">{doc.date} • {doc.size}</p>
                        </div>
                      </div>
                      <button className="btn-outline text-sm">Download</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Amenities Tab */}
            {activeTab === 'amenities' && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Building Amenities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {amenities.map((amenity, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{amenity.name}</h4>
                        <div className={`w-3 h-3 rounded-full ${amenity.available ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">Hours: {amenity.hours}</p>
                      {amenity.available ? (
                        <button className="btn-primary text-sm w-full">
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Now
                        </button>
                      ) : (
                        <button className="btn-outline text-sm w-full" disabled>
                          Currently Unavailable
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Settings</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input type="text" value={resident.name} className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input type="email" value="sarah.johnson@email.com" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input type="tel" value="(555) 123-4567" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact</label>
                      <input type="text" value="John Johnson - (555) 987-6543" className="input-field" />
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Notification Preferences</h4>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" checked className="rounded" />
                        <span className="ml-2 text-sm text-gray-700">Email notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" checked className="rounded" />
                        <span className="ml-2 text-sm text-gray-700">SMS notifications</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded" />
                        <span className="ml-2 text-sm text-gray-700">Marketing emails</span>
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary">
                    Save Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}