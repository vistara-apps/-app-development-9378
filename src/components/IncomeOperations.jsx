import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  DollarSign, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Calendar,
  CreditCard,
  Download,
  Bell
} from 'lucide-react'

export default function IncomeOperations() {
  const [activeTab, setActiveTab] = useState('overview')

  const rentRoll = [
    { 
      id: 1, 
      tenant: 'Sarah Johnson', 
      unit: '4B', 
      property: 'Sunset Apartments',
      rent: 2500, 
      dueDate: '2024-01-01', 
      status: 'paid',
      paidDate: '2023-12-30',
      paymentMethod: 'ACH'
    },
    { 
      id: 2, 
      tenant: 'Michael Chen', 
      unit: '2A', 
      property: 'Downtown Lofts',
      rent: 3200, 
      dueDate: '2024-01-01', 
      status: 'overdue',
      daysOverdue: 5,
      paymentMethod: 'Credit Card'
    },
    { 
      id: 3, 
      tenant: 'Emma Rodriguez', 
      unit: '1C', 
      property: 'Garden View Condos',
      rent: 1900, 
      dueDate: '2024-01-01', 
      status: 'pending',
      paymentMethod: 'Bank Transfer'
    },
    { 
      id: 4, 
      tenant: 'David Kim', 
      unit: '3A', 
      property: 'Metro Heights',
      rent: 2800, 
      dueDate: '2024-01-01', 
      status: 'paid',
      paidDate: '2023-12-29',
      paymentMethod: 'ACH'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'overdue':
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case 'pending':
        return <Calendar className="h-5 w-5 text-yellow-500" />
      default:
        return <Calendar className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const totalRent = rentRoll.reduce((sum, tenant) => sum + tenant.rent, 0)
  const paidRent = rentRoll.filter(t => t.status === 'paid').reduce((sum, tenant) => sum + tenant.rent, 0)
  const overdueRent = rentRoll.filter(t => t.status === 'overdue').reduce((sum, tenant) => sum + tenant.rent, 0)
  const collectionRate = ((paidRent / totalRent) * 100).toFixed(1)

  const expenses = [
    { category: 'Maintenance', amount: 2450, change: '+12%' },
    { category: 'Insurance', amount: 890, change: '0%' },
    { category: 'Property Tax', amount: 3200, change: '+5%' },
    { category: 'Management Fees', amount: 1200, change: '0%' },
    { category: 'Utilities', amount: 680, change: '-8%' },
  ]

  const upcomingPayments = [
    { tenant: 'All Tenants', description: 'February Rent Due', amount: 12400, date: '2024-02-01' },
    { tenant: 'Property Insurance', description: 'Quarterly Premium', amount: 2670, date: '2024-01-15' },
    { tenant: 'City of Springfield', description: 'Property Tax Q1', amount: 3200, date: '2024-01-31' },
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
              <h1 className="text-2xl font-semibold text-gray-900">Automated Income Operations</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </button>
              <button className="btn-primary">
                <Bell className="h-4 w-4 mr-2" />
                Send Reminders
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Financial Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Monthly Rent</p>
                <p className="text-2xl font-bold text-gray-900">${totalRent.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Collected This Month</p>
                <p className="text-2xl font-bold text-green-600">${paidRent.toLocaleString()}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue Amount</p>
                <p className="text-2xl font-bold text-red-600">${overdueRent.toLocaleString()}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-500" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Collection Rate</p>
                <p className="text-2xl font-bold text-gray-900">{collectionRate}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-accent" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Rent Roll
              </button>
              <button
                onClick={() => setActiveTab('expenses')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'expenses'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Expenses
              </button>
              <button
                onClick={() => setActiveTab('forecasting')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'forecasting'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Cash Flow Forecast
              </button>
            </nav>
          </div>
        </div>

        {/* Rent Roll Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">January 2024 Rent Roll</h3>
                <div className="flex space-x-2">
                  <button className="btn-outline text-sm">Process Late Fees</button>
                  <button className="btn-primary text-sm">Send Reminders</button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Property/Unit</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rent Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Method</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {rentRoll.map((tenant) => (
                      <tr key={tenant.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                              <span className="text-white text-sm font-medium">
                                {tenant.tenant.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">{tenant.tenant}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{tenant.property}</div>
                          <div className="text-sm text-gray-500">Unit {tenant.unit}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">${tenant.rent.toLocaleString()}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{tenant.dueDate}</div>
                          {tenant.status === 'overdue' && (
                            <div className="text-xs text-red-600">{tenant.daysOverdue} days overdue</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(tenant.status)}
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(tenant.status)}`}>
                              {tenant.status}
                            </span>
                          </div>
                          {tenant.paidDate && (
                            <div className="text-xs text-gray-500 mt-1">Paid: {tenant.paidDate}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-1">
                            <CreditCard className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{tenant.paymentMethod}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex space-x-2">
                            {tenant.status === 'overdue' && (
                              <button className="text-red-600 hover:text-red-900">Send Notice</button>
                            )}
                            {tenant.status === 'pending' && (
                              <button className="text-primary hover:text-primary/80">Remind</button>
                            )}
                            <button className="text-gray-600 hover:text-gray-900">View</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Automated Payment Rules</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div>
                      <p className="font-medium text-green-800">Auto Late Fee</p>
                      <p className="text-sm text-green-600">Applied after 5 days</p>
                    </div>
                    <span className="text-green-800 font-medium">$75</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="font-medium text-blue-800">Payment Reminders</p>
                      <p className="text-sm text-blue-600">Sent 3 days before due</p>
                    </div>
                    <span className="text-blue-800 font-medium">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <p className="font-medium text-yellow-800">Grace Period</p>
                      <p className="text-sm text-yellow-600">No fees for first 3 days</p>
                    </div>
                    <span className="text-yellow-800 font-medium">3 Days</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Payment Methods</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <CreditCard className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium">ACH Transfer</span>
                    </div>
                    <span className="text-sm text-gray-600">67% of tenants</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <DollarSign className="h-4 w-4 text-green-600" />
                      </div>
                      <span className="text-sm font-medium">Credit Card</span>
                    </div>
                    <span className="text-sm text-gray-600">25% of tenants</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-purple-600" />
                      </div>
                      <span className="text-sm font-medium">Bank Transfer</span>
                    </div>
                    <span className="text-sm text-gray-600">8% of tenants</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Expenses Tab */}
        {activeTab === 'expenses' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Expenses Breakdown</h3>
              <div className="space-y-4">
                {expenses.map((expense, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{expense.category}</p>
                        <p className="text-sm text-gray-600">Monthly expense</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">${expense.amount.toLocaleString()}</p>
                      <p className={`text-sm ${expense.change.startsWith('+') ? 'text-red-600' : expense.change.startsWith('-') ? 'text-green-600' : 'text-gray-600'}`}>
                        {expense.change}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">Total Monthly Expenses</span>
                  <span className="text-xl font-bold text-gray-900">
                    ${expenses.reduce((sum, exp) => sum + exp.amount, 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Cash Flow Forecast Tab */}
        {activeTab === 'forecasting' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Payments</h3>
                <div className="space-y-3">
                  {upcomingPayments.map((payment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{payment.tenant}</p>
                        <p className="text-sm text-gray-600">{payment.description}</p>
                        <p className="text-xs text-gray-500">Due: {payment.date}</p>
                      </div>
                      <span className="font-semibold text-gray-900">${payment.amount.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Cash Flow Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Expected Income</span>
                    <span className="font-semibold text-green-600">+$12,400</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Scheduled Expenses</span>
                    <span className="font-semibold text-red-600">-$8,420</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Maintenance Reserve</span>
                    <span className="font-semibold text-yellow-600">-$1,240</span>
                  </div>
                  <hr className="border-gray-200" />
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Net Cash Flow</span>
                    <span className="text-lg font-bold text-green-600">+$2,740</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">6-Month Forecast</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Month</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Income</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Expenses</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Cash Flow</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Occupancy</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {[
                      { month: 'Jan 2024', income: 12400, expenses: 8420, occupancy: '95%' },
                      { month: 'Feb 2024', income: 12400, expenses: 7890, occupancy: '96%' },
                      { month: 'Mar 2024', income: 12950, expenses: 8650, occupancy: '98%' },
                      { month: 'Apr 2024', income: 13200, expenses: 9100, occupancy: '100%' },
                      { month: 'May 2024', income: 13200, expenses: 8950, occupancy: '100%' },
                      { month: 'Jun 2024', income: 13500, expenses: 9200, occupancy: '100%' }
                    ].map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.month}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">${row.income.toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">${row.expenses.toLocaleString()}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ${(row.income - row.expenses).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{row.occupancy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}