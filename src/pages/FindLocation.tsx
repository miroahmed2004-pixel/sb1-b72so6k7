import React, { useState } from 'react';
import { Search, MapPin, Clock, Phone, Plus } from 'lucide-react';

interface RecyclingPoint {
  id: number;
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
  type: string;
  distance: string;
}

export default function FindLocation() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [showSuggestForm, setShowSuggestForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    locationName: '',
    address: '',
    city: '',
    phone: '',
    message: ''
  });

  // Mock data for recycling points
  const recyclingPoints: RecyclingPoint[] = [
    {
      id: 1,
      name: "Central Pharmacy",
      address: "123 Main Street",
      city: "New York",
      phone: "(555) 123-4567",
      hours: "Mon-Fri 9AM-7PM, Sat 9AM-5PM",
      type: "Pharmacy",
      distance: "0.5 miles"
    },
    {
      id: 2,
      name: "St. Mary's Hospital",
      address: "456 Health Ave",
      city: "New York",
      phone: "(555) 987-6543",
      hours: "24/7",
      type: "Hospital",
      distance: "1.2 miles"
    },
    {
      id: 3,
      name: "Green Valley Clinic",
      address: "789 Wellness Dr",
      city: "Brooklyn",
      phone: "(555) 456-7890",
      hours: "Mon-Fri 8AM-6PM",
      type: "Clinic",
      distance: "2.1 miles"
    }
  ];

  const cities = ['New York', 'Brooklyn', 'Queens', 'Manhattan', 'Bronx'];

  const filteredPoints = recyclingPoints.filter(point => {
    const matchesSearch = point.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         point.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = selectedCity === '' || point.city === selectedCity;
    return matchesSearch && matchesCity;
  });

  const handleSuggestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    alert('Thank you for your suggestion! We\'ll review it and get back to you.');
    setShowSuggestForm(false);
    setFormData({
      name: '',
      email: '',
      locationName: '',
      address: '',
      city: '',
      phone: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-700 to-green-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Find a Recycling Point
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Locate authorized medication disposal sites near you
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">All Cities</option>
                {cities.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>

              <button
                onClick={() => setShowSuggestForm(true)}
                className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Plus className="mr-2 h-4 w-4" />
                Suggest Location
              </button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Interactive Map</h3>
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <div className="text-center text-gray-600">
                <MapPin className="h-12 w-12 mx-auto mb-2" />
                <p>Interactive map will be displayed here</p>
                <p className="text-sm">Showing {filteredPoints.length} recycling points</p>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPoints.map((point) => (
              <div key={point.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{point.name}</h3>
                    <span className="inline-block px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      {point.type}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">{point.distance}</span>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{point.address}, {point.city}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{point.hours}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-gray-400" />
                    <span>{point.phone}</span>
                  </div>
                </div>

                <button className="w-full mt-4 px-4 py-2 bg-green-700 text-white font-medium rounded-lg hover:bg-green-800 transition-colors duration-200">
                  Get Directions
                </button>
              </div>
            ))}
          </div>

          {filteredPoints.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No recycling points found matching your search criteria.</p>
              <button
                onClick={() => setShowSuggestForm(true)}
                className="mt-4 inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                <Plus className="mr-2 h-4 w-4" />
                Suggest a New Location
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Suggest Location Modal */}
      {showSuggestForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Suggest a Collection Point</h3>
              <form onSubmit={handleSuggestSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location Name</label>
                  <input
                    type="text"
                    required
                    value={formData.locationName}
                    onChange={(e) => setFormData({...formData, locationName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone (Optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Additional Information</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Operating hours, special requirements, etc."
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-green-700 text-white py-2 px-4 rounded-lg hover:bg-green-800 transition-colors duration-200"
                  >
                    Submit Suggestion
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSuggestForm(false)}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}