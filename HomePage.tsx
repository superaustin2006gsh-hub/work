import React from 'react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white bg-cover bg-center" style={{ backgroundImage: `url('https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')` }}>
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="relative z-10 px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
            Premium Mobile Detailing in Gilbert, AZ
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 animate-fade-in-up">
            We bring the showroom shine to your doorstep. Unmatched quality and convenience.
          </p>
          <Link 
            to="/contact" 
            className="bg-brand-blue text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>

      {/* Services Highlight Section */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Our Premier Services</h2>
            <p className="mt-4 text-lg text-gray-400">Tailored packages to meet your car's specific needs.</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Service 1 */}
            <div className="bg-brand-gray p-8 rounded-lg shadow-lg text-center">
                <h3 className="text-2xl font-bold text-white mb-4">Basic Exterior Wash</h3>
                <p className="text-gray-300 mb-6">Perfect for a quick refresh. Includes a hand wash, wheel cleaning, and tire shine.</p>
                <Link to="/services" className="font-semibold text-brand-blue hover:text-blue-400">Learn More &rarr;</Link>
            </div>
            {/* Service 2 */}
            <div className="bg-brand-gray p-8 rounded-lg shadow-lg text-center">
                <h3 className="text-2xl font-bold text-white mb-4">Interior Detail</h3>
                <p className="text-gray-300 mb-6">A comprehensive clean for your cabin, including vacuuming, shampoo, and conditioning.</p>
                <Link to="/services" className="font-semibold text-brand-blue hover:text-blue-400">Learn More &rarr;</Link>
            </div>
            {/* Service 3 */}
            <div className="bg-brand-gray p-8 rounded-lg shadow-lg text-center">
                <h3 className="text-2xl font-bold text-white mb-4">Full Detail Package</h3>
                <p className="text-gray-300 mb-6">The ultimate inside-and-out service for a complete top-to-bottom transformation.</p>
                <Link to="/services" className="font-semibold text-brand-blue hover:text-blue-400">Learn More &rarr;</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <img src="https://images.pexels.com/photos/8982362/pexels-photo-8982362.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Detailer cleaning a car dashboard" className="rounded-lg shadow-2xl"/>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-6">Why Gilbert's Mobile Detailing?</h2>
            <ul className="space-y-6 text-lg text-gray-300">
                <li className="flex items-start"><strong className="text-brand-blue mr-3 text-2xl">&bull;</strong> <span><strong>Convenience:</strong> We come to your home or office, saving you time and hassle.</span></li>
                <li className="flex items-start"><strong className="text-brand-blue mr-3 text-2xl">&bull;</strong> <span><strong>Professional Quality:</strong> We use only premium products and proven techniques for flawless results.</span></li>
                <li className="flex items-start"><strong className="text-brand-blue mr-3 text-2xl">&bull;</strong> <span><strong>Attention to Detail:</strong> From air vents to wheel wells, no spot is overlooked.</span></li>
                <li className="flex items-start"><strong className="text-brand-blue mr-3 text-2xl">&bull;</strong> <span><strong>Trusted & Rated:</strong> Rated 5 stars by 100+ happy clients across the valley.</span></li>
            </ul>
          </div>
        </div>
      </section>
      
      {/* Testimonial Section */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-2xl font-medium text-white italic">"The best my car has looked since I drove it off the lot. The attention to detail was incredible, and the convenience is a game-changer. I highly recommend Gilbert's!"</p>
          <p className="mt-6 text-lg font-semibold text-gray-300">- Sarah J., Chandler, AZ</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-blue">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Ready for a spotless car?</span>
            <span className="block text-black">Book your mobile detail today.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link to="/contact" className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-brand-blue bg-white hover:bg-gray-200">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;