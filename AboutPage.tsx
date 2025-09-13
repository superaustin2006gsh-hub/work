import React from 'react';
import FAQItem from '../components/FAQItem';
import type { FAQItem as FAQItemType } from '../types';

const faqs: FAQItemType[] = [
  {
    question: 'What areas do you serve?',
    answer: 'We proudly provide mobile detailing services to Gilbert, Chandler, Queen Creek, and select areas of Mesa. If you\'re unsure if you are in our service area, please give us a call!',
  },
  {
    question: 'How long does a detail take?',
    answer: 'The duration depends on the package selected and the condition of the vehicle. A Basic Exterior Wash can take about an hour, while a Full Detail Package can take 2-4 hours.',
  },
  {
    question: 'Do I need to provide water or power?',
    answer: 'Yes, we require access to your water and power outlets to operate our equipment. We bring all the necessary hoses and extension cords, but we do need to connect to your utilities on-site.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept tap to pay (all major credit cards), Venmo, PayPal, and cash. Payment is due upon completion of the service.',
  },
  {
    question: 'How do I book an appointment?',
    answer: 'The easiest way to book is by filling out our contact form on the Contact page or by calling us directly. We\'ll discuss your needs and schedule a time that works for you.',
  },
];


const AboutPage: React.FC = () => {
  return (
    <div className="bg-black text-white">
      {/* About Us Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl mb-6">Our Passion for Perfection</h1>
            <p className="text-lg text-gray-300 mb-4">
              Gilbert's Mobile Detailing was born from a lifelong passion for cars and an obsession with the perfect shine. What started as a hobby detailing friends' and family's vehicles quickly grew into a full-time business dedicated to providing the highest quality car care in the valley.
            </p>
            <p className="text-lg text-gray-300">
              Our mission is simple: to deliver exceptional, convenient, and professional detailing services that exceed our clients' expectations. We treat every vehicle as if it were our own, using only the best products and techniques to protect your investment and bring out its true beauty.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img src="https://images.pexels.com/photos/4489749/pexels-photo-4489749.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Professional car polishing" className="rounded-lg shadow-2xl"/>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-gray-400">Have questions? We've got answers.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} item={faq} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;