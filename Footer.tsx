import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-gray-400">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h2 className="text-xl font-bold text-white mb-4">Gilbert's Mobile Detailing</h2>
            <p className="text-sm">Premium car care that comes to you. Serving Gilbert, AZ and surrounding areas.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white tracking-wider uppercase mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-white transition-colors duration-300">Home</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-300">Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-300">About & FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white tracking-wider uppercase mb-4">Contact Info</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                  <span className="font-bold mr-2">Phone:</span>
                  <a href="tel:480-818-4403" className="hover:text-white transition-colors duration-300">(480) 818-4403</a>
              </li>
              <li className="flex items-start">
                  <span className="font-bold mr-2">Email:</span>
                  <a href="mailto:connect@gilbertsmobiledetailing.com" className="hover:text-white transition-colors duration-300">connect@gilbertsmobiledetailing.com</a>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2">Service Area:</span>
                <span>Gilbert, Chandler, Queen Creek, & parts of Mesa</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white tracking-wider uppercase mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                <span className="sr-only">Facebook</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                <span className="sr-only">Instagram</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.012-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.343 2.525c.636-.247 1.363-.416 2.427-.465C9.793 2.013 10.147 2 12.315 2zm-1.161 1.043c-1.049.045-1.724.21-2.288.42a3.917 3.917 0 00-1.42 1.043A3.917 3.917 0 004.49 6.928c-.21.564-.375 1.24-.42 2.288-.045 1.025-.058 1.348-.058 3.784s.013 2.759.058 3.784c.045 1.048.21 1.724.42 2.288a3.917 3.917 0 001.043 1.42A3.917 3.917 0 006.928 20.49c.564.21 1.24.375 2.288.42 1.025.045 1.348.058 3.784.058s2.759-.013 3.784-.058c1.048-.045 1.724-.21 2.288-.42a3.917 3.917 0 001.42-1.043 3.917 3.917 0 001.043-1.42c.21-.564.375-1.24.42-2.288.045-1.025.058-1.348.058-3.784s-.013-2.759-.058-3.784c-.045-1.048-.21-1.724-.42-2.288a3.917 3.917 0 00-1.043-1.42A3.917 3.917 0 0018.072 4.49c-.564-.21-1.24-.375-2.288-.42-1.025-.045-1.348-.058-3.784-.058zM12 6.865a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27zM12 15a3 3 0 110-6 3 3 0 010 6z" clipRule="evenodd"></path></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Gilbert's Mobile Detailing. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;