import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="py-16 sm:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">Contact Us</h1>
          <p className="font-sans text-gray-300 leading-relaxed">
            We'd love to hear from you. Whether you have a question about our collections, need assistance with an order, or would like to share your feedback, please get in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="w-full">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-8">
                <div>
                  <label htmlFor="name" className="sr-only">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    placeholder="Name" 
                    className="w-full bg-transparent border-b border-gray-600 py-3 text-brand-offwhite placeholder-gray-500 focus:outline-none focus:border-brand-offwhite transition-colors"
                    aria-label="Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    placeholder="Email Address" 
                    className="w-full bg-transparent border-b border-gray-600 py-3 text-brand-offwhite placeholder-gray-500 focus:outline-none focus:border-brand-offwhite transition-colors"
                    aria-label="Email Address"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    placeholder="Phone Number" 
                    className="w-full bg-transparent border-b border-gray-600 py-3 text-brand-offwhite placeholder-gray-500 focus:outline-none focus:border-brand-offwhite transition-colors"
                    aria-label="Phone Number"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="sr-only">Message</label>
                  <textarea 
                    id="message" 
                    name="message"
                    rows={4}
                    placeholder="Your Message" 
                    className="w-full bg-transparent border-b border-gray-600 py-3 text-brand-offwhite placeholder-gray-500 focus:outline-none focus:border-brand-offwhite transition-colors resize-none"
                    aria-label="Your Message"
                  ></textarea>
                </div>
              </div>
              <div className="mt-8">
                <button 
                  type="submit"
                  className="font-sans uppercase tracking-wider text-sm bg-brand-offwhite text-brand-blue px-8 py-3 hover:bg-opacity-90 transition-all duration-300 w-full md:w-auto"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Contact Details */}
          <div className="space-y-8 text-center md:text-left pt-4">
            <div>
              <h3 className="font-serif text-2xl mb-2">General Inquiries</h3>
              <a href="mailto:hello@moreandmore.com" className="text-gray-300 hover:text-white transition-colors">
                hello@moreandmore.com
              </a>
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-2">Press & Media</h3>
              <a href="mailto:press@moreandmore.com" className="text-gray-300 hover:text-white transition-colors">
                press@moreandmore.com
              </a>
            </div>
            <div>
              <h3 className="font-serif text-2xl mb-2">Our Showroom</h3>
              <p className="text-gray-300">
                123 Elegance Avenue,<br/>
                Jewelry District, London<br/>
                By appointment only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;