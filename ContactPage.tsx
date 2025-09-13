import React from 'react';

const ContactPage: React.FC = () => {
    return (
        <div className="py-20 bg-brand-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Contact Us Directly</h1>
                    <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
                        For the fastest response, please call or email us. We're ready to schedule your detail and answer any questions!
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    <div className="space-y-8">
                        {/* Contact Info */}
                        <div className="bg-brand-gray p-8 rounded-lg shadow-xl text-center">
                            <h3 className="text-3xl font-bold text-white mb-6">Contact Information</h3>
                            <div className="space-y-6 text-lg">
                                <div>
                                    <p className="font-semibold text-gray-400">Phone (Best for quick quotes):</p>
                                    <a href="tel:480-818-4403" className="text-2xl font-bold text-brand-blue hover:text-blue-400 transition-colors duration-300">(480) 818-4403</a>
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-400">Email:</p>
                                    <a href="mailto:connect@gilbertsmobiledetailing.com" className="text-2xl font-bold text-brand-blue hover:text-blue-400 transition-colors duration-300">connect@gilbertsmobiledetailing.com</a>
                                </div>
                                <div className="text-gray-300">
                                    <p className="font-semibold text-gray-400">Hours:</p>
                                    <p>Mon, Wed, Fri, Sat: 8:00 AM - 6:00 PM</p>
                                    <p>Tues, Thurs: 3:00 PM - 6:00 PM</p>
                                    <p>Sun: Closed</p>
                                </div>
                            </div>
                        </div>

                        {/* Service Area */}
                        <div className="bg-brand-gray p-8 rounded-lg shadow-xl">
                             <h3 className="text-2xl font-bold text-white mb-4 text-center">Our Service Area</h3>
                             <p className="text-gray-300 mb-4 text-center">Proudly serving Gilbert, Chandler, Queen Creek, and parts of Mesa.</p>
                            <img src="https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Close-up of a freshly detailed car" className="rounded-md w-full h-64 object-cover"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;