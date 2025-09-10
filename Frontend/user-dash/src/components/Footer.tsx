import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-green-800 text-white mt-8">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4">About Us</h3>
            <p className="text-green-100 text-sm">
              We are committed to transforming waste management through community engagement
              and sustainable practices. Join us in our mission for a cleaner, greener future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-green-100 hover:text-white text-sm">Home</a></li>
              <li><a href="#" className="text-green-100 hover:text-white text-sm">Community Events</a></li>
              <li><a href="#" className="text-green-100 hover:text-white text-sm">Training</a></li>
              <li><a href="#" className="text-green-100 hover:text-white text-sm">Green Store</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center text-green-100 text-sm">
                <Phone className="w-4 h-4 mr-2" />
                <span>+91 123 456 7890</span>
              </div>
              <div className="flex items-center text-green-100 text-sm">
                <Mail className="w-4 h-4 mr-2" />
                <span>contact@wastemanagement.com</span>
              </div>
              <div className="flex items-center text-green-100 text-sm">
                <MapPin className="w-4 h-4 mr-2" />
                <span>123 Green Street, Eco City</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-green-100 hover:text-white">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-green-100 hover:text-white">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-green-100 hover:text-white">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-green-700 text-center text-green-100 text-sm">
          <p>&copy; {new Date().getFullYear()} Waste Management System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
