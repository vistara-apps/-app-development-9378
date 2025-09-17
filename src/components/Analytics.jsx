import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Users,
  DollarSign,
  Home,
  Calendar,
  Download,
  Filter,
  Eye,
  AlertTriangle
} from 'lucide-react'

export default function Analytics() {
  const [activeTab, setActiveTab] = useState('overview')
  const [timeRange, setTimeRange] = useState('6months')

  const portfolioStats = {
    totalProperties: 24,
    totalUnits: 180,
    occupancyRate: 86.7,
    monthlyRevenue: 284500,
    avgRent: 2250,
    avgDaysToLease: 12,
    churnRate: 8.5,
    netOperatingIncome: 198150
  }

  const performanceMetrics = [
    { 
      label: 'Portfolio Value', 
      value: '$12.4M', 
      change: '+8.2%', 
      trend: 'up',
      icon: Home 
    },
    { 
      label: 'Monthly Revenue', 
      value: '$284.5K', 
      change: '+5.7%', 
      trend: 'up',
      icon: DollarSign 
    },
    { 
      label: 'Occupancy Rate', 
      value: '86.7%', 
      change: '-2.1%', 
      trend: 'down',
      icon: Users 
    },
    { 
      label: 'Avg Days to Lease', 
      value: '12 days', 
      change: '-3 days', 
      trend: 'up',
      icon: Calendar 
    }
  ]

  const propertyPerformance = [
    { 
      name: 'Sunset Apartments', 
      units: 24, 
      occupancy: 95.8, 
      revenue: 48000, 
      roi: 8.2,
      trend: 'up'
    },
    { 
      name: 'Downtown Lofts', 
      units: 18, 
      occupancy: 88.9, 
      revenue: 54000, 
      roi: 9.1,
      trend: 'up'
    },
    { 
      name: 'Garden View Condos', 
      units: 32, 
      occupancy: 81.3, 
      revenue: 76800, 
      roi: 7.5,
      trend: 'down'
    },
    { 
      name: 'Metro Heights', 
      units: 45, 
      occupancy: 84.4, 
      revenue: 101250, 
      roi: 8.8,
      trend: 'stable'
    },
    { 
      name: 'Riverside Commons', 
      units: 36, 
      occupancy: 91.7, 
      revenue: 82800, 
      roi: 8.0,
      trend: 'up'
    }
  ]

  const churnPredictions = [
    {
      tenant: 'Michael Chen',
      unit: 'Downtown Lofts 2A',
      riskScore: 85,
      factors: ['Lease ending soon', 'Recent maintenance issues'],
      recommendedActions: ['Renewal incentive', 'Address maintenance']
    },
    {
      tenant: 'Lisa Park',
      unit: 'Metro Heights 3C',
      riskScore: 72,
      factors: ['Price sensitivity', 'Market research activity'],
      recommendedActions: ['Competitive pricing review', 'Retention offer']
    },
    {
      tenant: 'David Wilson',
      unit: 'Garden View 1B',
      riskScore: 68,
      factors: ['Late payments', 'Neighbor complaints'],
      recommendedActions: ['Payment plan', 'Community mediation']
    }
  ]

  const renovationROI = [
    {
      property: 'Sunset Apartments',
      renovation: 'Kitchen Upgrades',
      investment: 15000,
      rentIncrease: 200,
      paybackPeriod: 6.25,
      roi: 16.0
    },
    {
      property: 'Downtown Lofts',
      renovation: 'Bathroom Modernization',
      investment: 8000,
      rentIncrease: 150,
      paybackPeriod: 4.44,
      roi: 22.5
    },
    {
      property: 'Metro Heights',
      renovation: 'Flooring Replacement',
      investment: 5000,
      rentIncrease: 100,
      paybackPeriod: 4.17,
      roi: 24.0
    }
  ]

  const marketTrends = [
    { metric: 'Avg Market Rent', current: '$2,450', change: '+3.2%', forecast: '+2.8%' },
    { metric: 'Days on Market', current: '18 days', change: '-2 days', forecast: '16 days' },
    { metric: 'Vacancy Rate', current: '5.8%', change: '+0.3%', forecast: '5.5%' },
    { metric: 'Rent Growth', current: '3.2%', change: '+0.5%', forecast: '2.8%' }
  ]

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
    }
  }

  const getRiskColor = (score) => {
    if (score >= 80) return 'text-red-600 bg-red-100'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100'
    return 'text-green-600 bg-green-100'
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
              <h1 className="text-2xl font-semibold text-gray-900">Data-Driven Insights & Growth</h1>
            </div>
            <div className="flex items-center space-x-4">
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="1month">Last Month</option>
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
              <button className="btn-outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </button>
              <button className="btn-primary">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {performanceMetrics.map((metric, index) => (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {metric.trend === 'up' ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                    <span className={`text-sm font-medium ${
                      metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
                <metric.icon className="h-8 w-8 text-primary" />
              </div>
            </div>
          ))}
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
                Portfolio Overview
              </button>
              <button
                onClick={() => setActiveTab('churn')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'churn'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Churn Prediction
              </button>
              <button
                onClick={() => setActiveTab('renovation')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'renovation'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Renovation ROI
              </button>
              <button
                onClick={() => setActiveTab('market')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'market'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Market Analysis
              </button>
            </nav>
          </div>
        </div>

        {/* Portfolio Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Property Performance</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Units</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Occupancy</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Monthly Revenue</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ROI</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trend</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {propertyPerformance.map((property, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{property.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {property.units}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="text-sm font-medium text-gray-900">{property.occupancy}%</div>
                            <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-primary h-2 rounded-full" 
                                style={{ width: `${property.occupancy}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${property.revenue.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-gray-900">{property.roi}%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getTrendIcon(property.trend)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button className="text-primary hover:text-primary/80">
                            <Eye className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Revenue Trends</h4>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Revenue Chart Placeholder</p>
                </div>
              </div>

              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Occupancy Trends</h4>
                <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Occupancy Chart Placeholder</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Churn Prediction Tab */}
        {activeTab === 'churn' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">High-Risk Tenants</h3>
              <div className="space-y-4">
                {churnPredictions.map((prediction, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-medium text-gray-900">{prediction.tenant}</h4>
                          <span className="text-sm text-gray-600">{prediction.unit}</span>
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getRiskColor(prediction.riskScore)}`}>
                            {prediction.riskScore}% Risk
                          </span>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-sm text-gray-600 mb-1">Risk Factors:</p>
                          <div className="flex flex-wrap gap-2">
                            {prediction.factors.map((factor, idx) => (
                              <span key={idx} className="inline-flex px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                                {factor}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-gray-600 mb-1">Recommended Actions:</p>
                          <div className="flex flex-wrap gap-2">
                            {prediction.recommendedActions.map((action, idx) => (
                              <span key={idx} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                                {action}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button className="btn-primary text-sm">Take Action</button>
                        <button className="btn-outline text-sm">Contact</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Predicted Churn Rate</p>
                    <p className="text-2xl font-bold text-red-600">{portfolioStats.churnRate}%</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-red-500" />
                </div>
              </div>
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">At-Risk Tenants</p>
                    <p className="text-2xl font-bold text-yellow-600">{churnPredictions.length}</p>
                  </div>
                  <Users className="h-8 w-8 text-yellow-500" />
                </div>
              </div>
              <div className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Retention Rate</p>
                    <p className="text-2xl font-bold text-green-600">{(100 - portfolioStats.churnRate).toFixed(1)}%</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Renovation ROI Tab */}
        {activeTab === 'renovation' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Renovation ROI Analysis</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Renovation</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Investment</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rent Increase</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payback Period</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Annual ROI</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {renovationROI.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {item.property}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {item.renovation}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${item.investment.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                          +${item.rentIncrease}/month
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.paybackPeriod} years
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-medium text-green-600">{item.roi}%</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Recommended Renovations</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-green-800">Bathroom Upgrades</p>
                        <p className="text-sm text-green-600">Metro Heights Units</p>
                      </div>
                      <span className="text-green-800 font-medium">22% ROI</span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-blue-800">Energy Efficiency</p>
                        <p className="text-sm text-blue-600">Garden View Condos</p>
                      </div>
                      <span className="text-blue-800 font-medium">18% ROI</span>
                    </div>
                  </div>
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-yellow-800">Smart Home Features</p>
                        <p className="text-sm text-yellow-600">Downtown Lofts</p>
                      </div>
                      <span className="text-yellow-800 font-medium">15% ROI</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Investment Analysis</h4>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Investment (YTD)</span>
                    <span className="font-semibold text-gray-900">$28,000</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Annual Revenue Increase</span>
                    <span className="font-semibold text-green-600">+$5,400</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Average Payback Period</span>
                    <span className="font-semibold text-gray-900">5.2 years</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Portfolio ROI Improvement</span>
                    <span className="font-semibold text-primary">+2.1%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Market Analysis Tab */}
        {activeTab === 'market' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Market Trends</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {marketTrends.map((trend, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">{trend.metric}</h4>
                    <p className="text-xl font-bold text-gray-900 mb-1">{trend.current}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Change: {trend.change}</span>
                      <span className="text-gray-600">Forecast: {trend.forecast}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Competitive Analysis</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Your Portfolio</p>
                      <p className="text-sm text-gray-600">Average rent: $2,250</p>
                    </div>
                    <span className="text-primary font-medium">Baseline</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Market Average</p>
                      <p className="text-sm text-gray-600">Average rent: $2,450</p>
                    </div>
                    <span className="text-red-600 font-medium">+8.9%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Premium Properties</p>
                      <p className="text-sm text-gray-600">Average rent: $2,850</p>
                    </div>
                    <span className="text-red-600 font-medium">+26.7%</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Growth Opportunities</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-800">Rent Optimization</span>
                    </div>
                    <p className="text-sm text-green-700">Potential +$24K annual revenue</p>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <BarChart3 className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-blue-800">Market Expansion</span>
                    </div>
                    <p className="text-sm text-blue-700">3 target neighborhoods identified</p>
                  </div>
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <div className="flex items-center space-x-2 mb-1">
                      <Home className="h-4 w-4 text-purple-600" />
                      <span className="font-medium text-purple-800">Portfolio Diversification</span>
                    </div>
                    <p className="text-sm text-purple-700">Consider luxury segment entry</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h4 className="font-semibold text-gray-900 mb-4">Investment Recommendations</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <h5 className="font-medium text-gray-900 mb-2">Short Term (3-6 months)</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Optimize current rents</li>
                    <li>• Address maintenance backlogs</li>
                    <li>• Improve tenant retention</li>
                  </ul>
                </div>
                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <h5 className="font-medium text-gray-900 mb-2">Medium Term (6-18 months)</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Strategic renovations</li>
                    <li>• Technology upgrades</li>
                    <li>• Market expansion planning</li>
                  </ul>
                </div>
                <div className="text-center p-4 border border-gray-200 rounded-lg">
                  <h5 className="font-medium text-gray-900 mb-2">Long Term (18+ months)</h5>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Portfolio diversification</li>
                    <li>• New market entry</li>
                    <li>• Sustainability initiatives</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}