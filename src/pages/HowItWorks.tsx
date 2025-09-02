import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertTriangle, MapPin, Recycle, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: CheckCircle,
      title: "Check Expiry Dates",
      description: "Gather all expired or unused medications from your medicine cabinet, including prescription and over-the-counter drugs.",
      details: "Look for expiration dates on bottles, blister packs, and tubes. Include partial packages and opened medications."
    },
    {
      icon: AlertTriangle,
      title: "Sort & Prepare",
      description: "Separate medications by type and remove personal information from labels for privacy protection.",
      details: "Keep pills in original containers when possible. Remove or black out personal information with a permanent marker."
    },
    {
      icon: MapPin,
      title: "Find Collection Point",
      description: "Use our locator tool to find the nearest authorized medication disposal site in your area.",
      details: "Choose from pharmacies, hospitals, police stations, or special collection events near you."
    },
    {
      icon: Recycle,
      title: "Safe Disposal",
      description: "Drop off your medications at the collection point where they'll be safely incinerated or recycled.",
      details: "No appointment needed. Most collection points accept medications during regular business hours."
    }
  ];

  const faqs = [
    {
      question: "Can I throw medicine in the trash?",
      answer: "Never throw medications in household trash. They can contaminate landfills, water systems, and pose risks to children, pets, and wildlife. Always use proper disposal methods."
    },
    {
      question: "Can I flush medications down the toilet?",
      answer: "Only flush medications if specifically instructed on the label or medication guide. Most medications should never be flushed as they can contaminate water supplies."
    },
    {
      question: "What types of medications can be recycled?",
      answer: "Most prescription and over-the-counter medications can be safely disposed of through our program, including pills, liquids, creams, and inhalers. Controlled substances may have special requirements."
    },
    {
      question: "Is medication disposal free?",
      answer: "Yes! All medication disposal through our partner collection points is completely free. This service is provided as a public health and environmental protection measure."
    },
    {
      question: "What should I do with medical devices?",
      answer: "Medical devices like syringes, lancets, and insulin pens require special handling. Contact your healthcare provider or pharmacy for guidance on proper disposal of medical equipment."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-700 to-green-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How Medication Recycling Works
          </h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Follow our simple 4-step process to safely dispose of your unused 
            or expired medications and protect our environment.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors duration-200">
                    <step.icon className="h-6 w-6 text-green-700" />
                  </div>
                  <div className="text-sm font-bold text-green-700 mb-2">STEP {index + 1}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <p className="text-sm text-gray-500">{step.details}</p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-green-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about safe medication disposal
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-green-700 text-white font-medium rounded-lg hover:bg-green-800 transition-colors duration-200"
            >
              Have More Questions?
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}