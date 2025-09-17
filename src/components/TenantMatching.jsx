import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Users, Star, CheckCircle, AlertCircle, Clock, FileText, Download } from 'lucide-react'

export default function TenantMatching() {
  const [activeTab, setActiveTab] = useState('applications')

  const applications = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '(555) 123-4567',
      property: 'Sunset Apartments - Unit 4B',
      creditScore: 750,
      riskScore: 85,
      aiScore: 92,
      status: 'pending',
      appliedDate: '2024-01-15',
      income: '$75,000',
      employment: 'Software Engineer at TechCorp',
      avatar: 'SJ'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '(555) 987-6543',
      property: 'Downtown Lofts - Unit 2A',
      creditScore: 720,
      riskScore: 78,
      aiScore: 88,
      status: 'approved',
      appliedDate: '2024-01-14',
      income: '$85,000',
      employment: 'Marketing Director at StartupXYZ',
      avatar: 'MC'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      email: 'emma.rodriguez@email.com',
      phone: '(555) 456-7890',
      property: 'Garden View Condos - Unit 1C',
      creditScore: 680,
      riskScore: 65,
      aiScore: 72,
      status: 'review',
      appliedDate: '2024-01-13',
      income: '$62,000',
      employment: 'Nurse at General Hospital',
      avatar: 'ER'
    }
  ]

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600 bg-green-100'
    if (score >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'review':
        return <AlertCircle className="h-5 w-5 text-orange-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const handleApprove = (applicationId) => {
    console.log('Approving application:', applicationId)
    // In a real app, this would update the application status
  }

  const handleReject = (applicationId) => {
    console.log('Rejecting application:', applicationId)
    // In a real app, this would update the application status
  }

  const screeningChecks = [
    { name: 'Credit Check', status: 'completed', score: '750' },
    { name: 'Background Check', status: 'completed', score: 'Clear' },
    { name: 'Employment Verification', status: 'pending', score: 'In Progress' },
    { name: 'Income Verification', status: 'completed', score: 'Verified' },
    { name: 'Rental History', status: 'completed', score: 'Positive' },
    { name: 'References', status: 'pending', score: 'Pending' }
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
              <h1 className="text-2xl font-semibold text-gray-900">Smart Tenant Matching</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </button>
              <button className="btn-primary">
                <Users className="h-4 w-4 mr-2" />
                Invite Applications
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
              </div>
              <Users className="h-8 w-8 text-primary" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Review</p>
                <p className="text-2xl font-bold text-gray-900">8</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-500" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. AI Score</p>
                <p className="text-2xl font-bold text-gray-900">84</p>
              </div>
              <Star className="h-8 w-8 text-accent" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('applications')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'applications'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Applications
              </button>
              <button
                onClick={() => setActiveTab('screening')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'screening'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Screening Process
              </button>
            </nav>
          </div>
        </div>

        {/* Applications Tab */}
        {activeTab === 'applications' && (
          <div className="space-y-6">
            {applications.map((application) => (
              <div key={application.id} className="card">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">{application.avatar}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{application.name}</h3>
                      <p className="text-sm text-gray-600">{application.property}</p>
                      <p className="text-xs text-gray-500">Applied on {application.appliedDate}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">AI Score</p>
                      <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(application.aiScore)}`}>
                        {application.aiScore}
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Credit Score</p>
                      <p className="font-semibold text-gray-900">{application.creditScore}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Risk Score</p>
                      <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(application.riskScore)}`}>
                        {application.riskScore}
                      </div>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500 mb-1">Status</p>
                      <div className="flex items-center justify-center">
                        {getStatusIcon(application.status)}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                    <button
                      onClick={() => handleApprove(application.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(application.id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Reject
                    </button>
                    <button className="btn-outline text-sm">
                      <FileText className="h-4 w-4 mr-1" />
                      Details
                    </button>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Contact</p>
                      <p className="font-medium">{application.email}</p>
                      <p className="font-medium">{application.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Employment</p>
                      <p className="font-medium">{application.employment}</p>
                      <p className="font-medium">{application.income}/year</p>
                    </div>
                    <div>
                      <p className="text-gray-500">AI Analysis</p>
                      <p className="font-medium text-green-600">Strong candidate</p>
                      <p className="text-gray-600">High income stability, good credit history</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Screening Process Tab */}
        {activeTab === 'screening' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Automated Screening Process</h3>
              <div className="space-y-4">
                {screeningChecks.map((check, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        check.status === 'completed' ? 'bg-green-100' : 
                        check.status === 'pending' ? 'bg-yellow-100' : 'bg-gray-100'
                      }`}>
                        {check.status === 'completed' ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : check.status === 'pending' ? (
                          <Clock className="h-5 w-5 text-yellow-600" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-gray-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{check.name}</p>
                        <p className="text-sm text-gray-500">
                          {check.status === 'completed' ? 'Completed' : 
                           check.status === 'pending' ? 'In Progress' : 'Not Started'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{check.score}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">Screening Configuration</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Minimum Credit Score</span>
                    <input type="number" value="650" className="w-20 px-2 py-1 border border-gray-300 rounded text-sm" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Income Requirement</span>
                    <select className="px-2 py-1 border border-gray-300 rounded text-sm">
                      <option>3x Rent</option>
                      <option>2.5x Rent</option>
                      <option>4x Rent</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Background Check</span>
                    <input type="checkbox" checked className="rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Employment Verification</span>
                    <input type="checkbox" checked className="rounded" />
                  </div>
                </div>
              </div>

              <div className="card">
                <h4 className="font-semibold text-gray-900 mb-4">AI Scoring Weights</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Credit History (40%)</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Income Stability (30%)</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Rental History (20%)</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">References (10%)</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}