import React from 'react';
import { Link } from 'react-router-dom';
import type { ServicePackage } from '../types';

interface ServiceCardProps {
  service: ServicePackage;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className={`relative flex flex-col bg-brand-gray rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 ${service.isPopular ? 'border-2 border-brand-blue' : 'border-2 border-transparent'}`}>
      {service.isPopular && (
        <div className="absolute top-0 right-0 bg-brand-blue text-white text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
          POPULAR
        </div>
      )}
      <img className="h-48 w-full object-cover" src={service.imageUrl} alt={service.name} />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
        <p className="text-sm text-gray-300 mb-3 flex-grow">{service.description}</p>
        <p className="text-2xl font-extrabold text-white mb-4">
          <span className="text-base font-medium text-gray-400">Starting at </span>{service.price}
        </p>
        <ul className="space-y-2 mb-4">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-start text-sm text-gray-300">
              <svg className="w-4 h-4 text-brand-blue mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-2">
          <Link to="/contact" className="block w-full text-center bg-brand-blue text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors duration-300 shadow-md">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;