import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Upload, Wand2, DollarSign, Eye, Camera, MapPin } from 'lucide-react'

export default function ListingStudio() {
  const [property, setProperty] = useState({
    address: '',
    unitType: 'apartment',
    bedrooms: 1,
    bathrooms: 1,
    sqft: '',
    description: '',
    photos: [],
    price: '',
    pricingStrategy: 'dynamic'
  })

  const [aiGenerated, setAiGenerated] = useState({
    description: false,
    photos: false,
    pricing: false
  })

  const handleGenerateDescription = () => {
    const sampleDescriptions = [
      "Stunning modern apartment with sleek finishes and abundant natural light. Features updated kitchen with stainless steel appliances, spacious living area perfect for entertaining, and private balcony with city views. Located in vibrant neighborhood with easy access to dining, shopping, and public transportation.",
      "Charming unit in well-maintained building offers comfortable living with hardwood floors, large windows, and efficient layout. Updated bathroom and kitchen provide modern conveniences while maintaining classic character. Quiet street location with nearby parks and cafes.",
      "Luxury living at its finest! This beautifully appointed residence boasts premium finishes, granite countertops, and in-unit laundry. Building amenities include fitness center, rooftop deck, and 24/7 concierge. Prime location minutes from downtown."
    ]
    
    const randomDescription = sampleDescriptions[Math.floor(Math.random() * sampleDescriptions.length)]
    setProperty(prev => ({ ...prev, description: randomDescription }))
    setAiGenerated(prev => ({ ...prev, description: true }))
  }

  const handleGeneratePricing = () => {
    const basePrices = {
      'studio': 1200,
      'apartment': 1500,
      'house': 2200,
      'condo': 1800
    }
    
    const basePrice = basePrices[property.unitType] || 1500
    const adjustedPrice = basePrice + (property.bedrooms * 300) + (property.bathrooms * 150)
    const marketAdjustment = Math.floor(Math.random() * 400) - 200 // ±$200 market adjustment
    const finalPrice = adjustedPrice + marketAdjustment
    
    setProperty(prev => ({ ...prev, price: finalPrice.toString() }))
    setAiGenerated(prev => ({ ...prev, pricing: true }))
  }

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files)
    const photoUrls = files.map(file => URL.createObjectURL(file))
    setProperty(prev => ({ ...prev, photos: [...prev.photos, ...photoUrls] }))
  }

  const samplePhotos = [
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=300&h=200&fit=crop',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=300&h=200&fit=crop'
  ]

  const handleAIPhotoEnhancement = () => {
    setProperty(prev => ({ ...prev, photos: [...prev.photos, ...samplePhotos] }))
    setAiGenerated(prev => ({ ...prev, photos: true }))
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
              <h1 className="text-2xl font-semibold text-gray-900">AI Listing & Pricing Studio</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-outline">
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </button>
              <button className="btn-primary">Publish Listing</button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Details Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Property Address</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={property.address}
                      onChange={(e) => setProperty(prev => ({ ...prev, address: e.target.value }))}
                      placeholder="123 Main Street, City, State"
                      className="input-field pl-10"
                    />
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Unit Type</label>
                  <select
                    value={property.unitType}
                    onChange={(e) => setProperty(prev => ({ ...prev, unitType: e.target.value }))}
                    className="input-field"
                  >
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="condo">Condo</option>
                    <option value="studio">Studio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                  <select
                    value={property.bedrooms}
                    onChange={(e) => setProperty(prev => ({ ...prev, bedrooms: parseInt(e.target.value) }))}
                    className="input-field"
                  >
                    {[0, 1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num === 0 ? 'Studio' : num}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
                  <select
                    value={property.bathrooms}
                    onChange={(e) => setProperty(prev => ({ ...prev, bathrooms: parseFloat(e.target.value) }))}
                    className="input-field"
                  >
                    {[1, 1.5, 2, 2.5, 3, 3.5, 4].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* AI Description Generator */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Property Description</h3>
                <button
                  onClick={handleGenerateDescription}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <Wand2 className="h-4 w-4" />
                  <span>Generate with AI</span>
                </button>
              </div>
              <textarea
                value={property.description}
                onChange={(e) => setProperty(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter property description or use AI to generate one..."
                rows={6}
                className={`input-field ${aiGenerated.description ? 'bg-green-50 border-green-300' : ''}`}
              />
              {aiGenerated.description && (
                <p className="text-sm text-green-600 mt-2">✨ Generated by AI - feel free to edit!</p>
              )}
            </div>

            {/* Photo Management */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Property Photos</h3>
                <div className="flex space-x-2">
                  <label className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
                    <Upload className="h-4 w-4" />
                    <span>Upload</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <button
                    onClick={handleAIPhotoEnhancement}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Camera className="h-4 w-4" />
                    <span>AI Enhance</span>
                  </button>
                </div>
              </div>
              
              {property.photos.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.photos.map((photo, index) => (
                    <div key={index} className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                      <img src={photo} alt={`Property ${index + 1}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Upload photos or use AI enhancement to get started</p>
                </div>
              )}
              
              {aiGenerated.photos && (
                <p className="text-sm text-green-600 mt-4">✨ Photos enhanced with AI optimization!</p>
              )}
            </div>
          </div>

          {/* Pricing & Preview */}
          <div className="space-y-6">
            {/* AI Pricing */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Pricing Strategy</h3>
                <button
                  onClick={handleGeneratePricing}
                  className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
                >
                  <DollarSign className="h-4 w-4" />
                  <span>AI Price</span>
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pricing Strategy</label>
                  <select
                    value={property.pricingStrategy}
                    onChange={(e) => setProperty(prev => ({ ...prev, pricingStrategy: e.target.value }))}
                    className="input-field"
                  >
                    <option value="dynamic">Dynamic Pricing</option>
                    <option value="fixed">Fixed Price</option>
                    <option value="competitive">Competitive Analysis</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Rent</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={property.price}
                      onChange={(e) => setProperty(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="2,500"
                      className={`input-field pl-8 ${aiGenerated.pricing ? 'bg-green-50 border-green-300' : ''}`}
                    />
                    <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  </div>
                  {aiGenerated.pricing && (
                    <p className="text-sm text-green-600 mt-2">✨ AI-optimized pricing based on market data</p>
                  )}
                </div>
              </div>
            </div>

            {/* Listing Preview */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Listing Preview</h3>
              <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <div className="aspect-video bg-gray-300 rounded-lg mb-4 flex items-center justify-center">
                  {property.photos.length > 0 ? (
                    <img src={property.photos[0]} alt="Property" className="w-full h-full object-cover rounded-lg" />
                  ) : (
                    <Camera className="h-8 w-8 text-gray-400" />
                  )}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {property.bedrooms === 0 ? 'Studio' : `${property.bedrooms} bed`} / {property.bathrooms} bath {property.unitType}
                </h4>
                <p className="text-sm text-gray-600 mb-2">{property.address || '123 Main Street, City, State'}</p>
                <p className="text-lg font-bold text-primary">${property.price || '2,500'}/month</p>
                {property.description && (
                  <p className="text-sm text-gray-600 mt-3 line-clamp-3">{property.description}</p>
                )}
              </div>
            </div>

            {/* Market Insights */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Insights</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Market Rent</span>
                  <span className="font-medium">$2,450</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Days on Market</span>
                  <span className="font-medium">18 days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Competition Level</span>
                  <span className="font-medium text-yellow-600">Moderate</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Occupancy Rate</span>
                  <span className="font-medium text-green-600">94%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}