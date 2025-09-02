import React from 'react';
import { Leaf, Facebook, Twitter, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="h-8 w-8" />
              <span className="text-xl font-bold">Green Med</span>
            </div>
            <p className="text-green-100 mb-4 max-w-md">
              Making medication disposal safe and sustainable for our planet and communities. 
              Together, we can protect our environment while ensuring public health safety.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-green-100 hover:text-white cursor-pointer transition-colors duration-200" />
              <Twitter className="h-5 w-5 text-green-100 hover:text-white cursor-pointer transition-colors duration-200" />
              <Instagram className="h-5 w-5 text-green-100 hover:text-white cursor-pointer transition-colors duration-200" />
              <Mail className="h-5 w-5 text-green-100 hover:text-white cursor-pointer transition-colors duration-200" />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/how-it-works" className="text-green-100 hover:text-white transition-colors duration-200">How It Works</a></li>
              <li><a href="/find-location" className="text-green-100 hover:text-white transition-colors duration-200">Find Location</a></li>
              <li><a href="/community" className="text-green-100 hover:text-white transition-colors duration-200">Community</a></li>
              <li><a href="/contact" className="text-green-100 hover:text-white transition-colors duration-200">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-green-100 hover:text-white transition-colors duration-200">Safety Guidelines</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors duration-200">Environmental Impact</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors duration-200">FAQ</a></li>
              <li><a href="#" className="text-green-100 hover:text-white transition-colors duration-200">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-600 mt-8 pt-8 text-center">
          <p className="text-green-100">
            © 2025 Green Med. All rights reserved. Making healthcare sustainable.
          </p>
        </div>
      </div>
    </footer>
  );
}