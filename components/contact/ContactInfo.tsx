import { Phone, MapPin, Clock, Globe } from 'lucide-react';

export default function ContactInfo() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918122988890';

  return (
    <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
      
      {/* Semantic address block for local SEO */}
      <div className="space-y-6">
        <h2 className="font-sniglet font-bold text-2xl text-brand-navy mb-4 border-b-2 border-brand-gold pb-2 w-fit">
          Get in Touch
        </h2>

        <address className="not-italic space-y-4">
          {/* Phone */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-bg rounded-xl border border-gray-150 text-brand-navy shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-inter font-semibold text-sm text-brand-navy">Phone / WhatsApp</h3>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter text-sm text-gray-600 hover:text-brand-orange hover:underline block mt-0.5"
              >
                +91 81229 88890
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-bg rounded-xl border border-gray-150 text-brand-navy shrink-0">
              <span className="text-lg leading-none" aria-label="Email">📧</span>
            </div>
            <div>
              <h3 className="font-inter font-semibold text-sm text-brand-navy">Email Address</h3>
              <a
                href="mailto:soundsafariacademy@gmail.com"
                className="font-inter text-sm text-gray-600 hover:text-brand-orange hover:underline block mt-0.5"
              >
                soundsafariacademy@gmail.com
              </a>
            </div>
          </div>

          {/* Location — semantic microdata */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-bg rounded-xl border border-gray-150 text-brand-navy shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-inter font-semibold text-sm text-brand-navy">Location</h3>
              <span
                className="font-inter text-sm text-gray-600 block mt-0.5"
                itemProp="address"
                itemScope
                itemType="https://schema.org/PostalAddress"
              >
                <span itemProp="streetAddress">Spring Field Rivera, Ondipudhur</span>,{' '}
                <span itemProp="addressLocality">Coimbatore</span>,{' '}
                <span itemProp="addressRegion">Tamil Nadu</span>
                <br />
                <em className="text-brand-orange text-xs not-italic font-medium">
                  (Online Academy — Classes via Google Meet)
                </em>
              </span>
            </div>
          </div>

          {/* Hours */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-bg rounded-xl border border-gray-150 text-brand-navy shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-inter font-semibold text-sm text-brand-navy">Working Hours</h3>
              <span className="font-inter text-sm text-gray-600 block mt-0.5">
                <strong>Mon – Sun:</strong> 9:00 AM – 9:00 PM
              </span>
            </div>
          </div>

          {/* Service Area */}
          <div className="flex items-start gap-4">
            <div className="p-3 bg-brand-bg rounded-xl border border-gray-150 text-brand-navy shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-inter font-semibold text-sm text-brand-navy">Availability</h3>
              <span className="font-inter text-sm text-gray-600 block mt-0.5">
                Serving students across India via Google Meet
              </span>
            </div>
          </div>
        </address>
      </div>

      {/* Map Frame — Ondipudhur, Coimbatore */}
      <div className="relative w-full h-64 md:h-72 rounded-2xl overflow-hidden border-2 border-gray-150 shadow-inner flex-grow mt-6">
        <iframe
          title="Sound Safari Academy Map Location - Ondipudhur, Coimbatore"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2053!2d76.9558!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8598d7b22bf71%3A0x8f5e1b72f7c4c5c4!2sOndipudur%2C%20Coimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 w-full h-full"
        ></iframe>
      </div>

    </div>
  );
}
