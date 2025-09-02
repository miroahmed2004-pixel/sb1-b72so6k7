import React from 'react';
import { Calendar, User, ArrowRight, Leaf, Users, Award } from 'lucide-react';

export default function Community() {
  const articles = [
    {
      id: 1,
      title: "The Hidden Environmental Impact of Pharmaceutical Waste",
      excerpt: "Learn how improper medication disposal affects our water systems and wildlife, and what you can do to help.",
      author: "Dr. Sarah Johnson",
      date: "March 15, 2025",
      image: "https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Environment"
    },
    {
      id: 2,
      title: "Success Story: Community Pharmacy Partnership Program",
      excerpt: "How one community increased medication recycling rates by 300% through local pharmacy partnerships.",
      author: "Green Med Team",
      date: "March 12, 2025",
      image: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Success Story"
    },
    {
      id: 3,
      title: "Safe Storage Tips: Preventing Medication Misuse at Home",
      excerpt: "Essential guidelines for storing medications safely while awaiting disposal, protecting your family and pets.",
      author: "Dr. Michael Chen",
      date: "March 10, 2025",
      image: "https://images.pexels.com/photos/3786215/pexels-photo-3786215.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Safety"
    }
  ];

  const tips = [
    "Never share prescription medications with others",
    "Store medications in original containers with labels intact",
    "Keep medications in a cool, dry place away from children",
    "Check expiration dates regularly and dispose of expired medications",
    "Remove personal information from medication labels before disposal"
  ];

  const stats = [
    { number: "15,000+", label: "Medications Recycled", icon: Leaf },
    { number: "850+", label: "Community Members", icon: Users },
    { number: "45", label: "Partner Locations", icon: Award }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-700 to-green-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Community & Awareness
          </h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Join our community in making medication disposal safer and more sustainable
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors duration-200">
                  <stat.icon className="h-8 w-8 text-green-700" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Latest Articles & Resources
            </h2>
            <p className="text-xl text-gray-600">
              Stay informed about medication safety and environmental protection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full mb-3">
                    {article.category}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{article.date}</span>
                    </div>
                  </div>
                  <button className="mt-4 inline-flex items-center text-green-700 font-medium hover:text-green-800 transition-colors duration-200">
                    Read More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Medication Safety Tips
            </h2>
            <p className="text-xl text-gray-600">
              Essential practices for safe medication handling and storage
            </p>
          </div>

          <div className="space-y-4">
            {tips.map((tip, index) => (
              <div key={index} className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start">
                  <div className="bg-green-100 rounded-full p-2 mr-4 flex-shrink-0">
                    <Leaf className="h-5 w-5 text-green-700" />
                  </div>
                  <p className="text-gray-700 leading-relaxed">{tip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}