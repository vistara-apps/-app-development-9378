import { Link } from 'react-router-dom'
import { Building2, Brain, Smartphone, TrendingUp, Users, Wrench } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="relative z-10 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold text-white">TenantFlow AI</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-white/80 hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="text-white/80 hover:text-white transition-colors">Pricing</a>
              <a href="#about" className="text-white/80 hover:text-white transition-colors">About</a>
              <Link to="/dashboard" className="bg-accent hover:bg-accent/90 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen flex items-center">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="20" cy="20" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Smart Estate, Jobs for AI
              <span className="block text-accent">Property Management</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-2xl">
              Harness the power of artificial intelligence to transform your property operations. Automate listings, optimize pricing, and deliver exceptional tenant experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/dashboard" className="btn-primary text-center">
                Start Free Trial
              </Link>
              <button className="btn-outline border-white/30 text-white hover:bg-white/10">
                Watch Demo
              </button>
            </div>
          </div>

          <div className="relative animate-slide-up">
            <div className="relative">
              {/* Phone mockup */}
              <div className="mx-auto w-80 h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-2 shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-2xl p-6 relative overflow-hidden">
                  {/* 3D Building Icon */}
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
                    <div className="relative">
                      <Building2 className="h-20 w-20 text-white/90" />
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full"></div>
                      <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-yellow-400 rounded-full"></div>
                    </div>
                  </div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-20 right-4">
                    <div className="w-8 h-8 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center">
                      <Brain className="h-4 w-4 text-white" />
                    </div>
                  </div>
                  
                  <div className="absolute top-32 left-4">
                    <div className="w-6 h-6 bg-accent/80 rounded-full"></div>
                  </div>
                  
                  <div className="absolute bottom-20 right-6">
                    <div className="w-10 h-10 bg-white/15 rounded-xl backdrop-blur-sm flex items-center justify-center">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                  </div>
                  
                  <div className="absolute bottom-32 left-6">
                    <div className="w-4 h-4 bg-yellow-400/80 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Property Operations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform every aspect of your property management with intelligent automation and data-driven insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI Listing & Pricing Studio</h3>
              <p className="text-gray-600">
                Automate property listings with AI-generated descriptions, photo enhancements, and dynamic pricing optimization.
              </p>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Tenant Matching</h3>
              <p className="text-gray-600">
                AI-powered tenant scoring, automated screening, and digital applications with integrated background checks.
              </p>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                <TrendingUp className="h-6 w-6 text-green-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Automated Income Operations</h3>
              <p className="text-gray-600">
                Streamline rent collection, automate late fees, and manage financial operations with cashflow forecasting.
              </p>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors">
                <Wrench className="h-6 w-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Intelligent Maintenance</h3>
              <p className="text-gray-600">
                AI-powered request triaging, vendor matching, and predictive maintenance scheduling.
              </p>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                <Smartphone className="h-6 w-6 text-purple-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Resident Experience Portal</h3>
              <p className="text-gray-600">
                Dedicated tenant portal for communication, document access, maintenance tracking, and amenity booking.
              </p>
            </div>

            <div className="card group hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                <Building2 className="h-6 w-6 text-indigo-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Data-Driven Insights</h3>
              <p className="text-gray-600">
                Portfolio analytics, churn prediction, renovation ROI scoring, and investor-ready reporting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Property Operations?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of property managers who are already using AI to optimize their operations and maximize revenue.
          </p>
          <Link to="/dashboard" className="bg-white hover:bg-gray-100 text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
            Start Your Free Trial Today
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Building2 className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold">TenantFlow AI</span>
            </div>
            <div className="text-gray-400">
              © 2024 TenantFlow AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}