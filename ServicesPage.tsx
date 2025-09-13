import React from 'react';
import ServiceCard from '../components/ServiceCard';
import type { ServicePackage } from '../types';

const services: ServicePackage[] = [
  {
    name: 'Basic Exterior Wash',
    price: '$50',
    description: 'Perfect for a quick refresh and shine.',
    features: [
      'Hand wash & dry exterior',
      'Gentle wheel cleaning',
      'Tire shine application',
      'Streak-free window cleaning',
    ],
    imageUrl: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
  {
    name: 'Full Detail Package',
    price: '$180',
    description: 'The ultimate inside-and-out service for a complete top-to-bottom refresh.',
    features: [
      'Exterior hand wash, dry & tire shine',
      'Wheel cleaning',
      'Full interior vacuuming & wipe-down',
      'Carpet and seat shampoo & extraction',
      'Interior & exterior glass cleaned',
      'Odor neutralizer treatment',
    ],
    imageUrl: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    isPopular: true,
  },
  {
    name: 'Interior Detail',
    price: '$120',
    description: 'Comprehensive care for your cabin to restore a fresh, comfortable, and spotless interior.',
    features: [
      'Full interior vacuuming (carpets, mats, seats, trunk)',
      'Dashboard, vents, and console cleaned & dusted',
      'Carpet and floor mat shampoo & extraction',
      'Seat shampoo (cloth) or deep clean (leather/vinyl)',
      'Interior window cleaning (smudge-free finish)',
      'Odor neutralizer treatment',
    ],
    imageUrl: 'https://images.pexels.com/photos/17062973/pexels-photo-17062973/free-photo-of-a-steering-wheel-and-dashboard-of-a-car.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
  },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Our Detailing Packages</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
            Choose the perfect package to restore and protect your vehicle. Prices may vary based on vehicle size and condition.
          </p>
        </div>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;