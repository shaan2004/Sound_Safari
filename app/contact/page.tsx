import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import EnquiryForm from '@/components/common/EnquiryForm';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getBreadcrumbSchema, getLocalBusinessSchema } from '@/lib/schema';
import { Phone, MapPin, Clock, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us | Sound Safari Academy',
  description:
    'Reach out to Sound Safari Academy. Email us at soundsafariacademy@gmail.com or book a free live placement session for your child via Google Meet.',
  alternates: { canonical: 'https://soundsafariacademy.com/contact' },
};

interface ContactPageProps {
  searchParams: {
    course?: string;
  };
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', item: '/' },
    { name: 'Contact', item: '/contact' },
  ]);

  const localBusinessSchema = getLocalBusinessSchema();

  // Handle course pre-selection from URL query params
  const courseParam = searchParams.course;
  let preselectVal: 'phonics-reading' | 'spelling-rules' | 'public-speaking' | 'not-sure' = 'not-sure';
  
  if (courseParam === 'phonics-reading') preselectVal = 'phonics-reading';
  else if (courseParam === 'spelling-rules') preselectVal = 'spelling-rules';
  else if (courseParam === 'public-speaking') preselectVal = 'public-speaking';

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '918122988890';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Hero Header */}
      <section className="relative bg-gradient-to-b from-brand-navy/10 to-brand-bg py-16 overflow-hidden">
        
        {/* Leaf Decorative Image */}
        <div className="absolute right-[-20px] top-[-30px] lg:right-[-60px] lg:top-[-80px] pointer-events-none select-none z-0 opacity-40 lg:opacity-80 w-[200px] lg:w-[400px]">
          <Image
            src="/mascots/leaf.png"
            alt="Decorative Leaf"
            width={400}
            height={400}
            priority
            className="object-contain w-full h-auto"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          
          {/* Tiger Contact Image */}
          <div className="absolute left-[-10px] bottom-[-10px] lg:-left-8 xl:left-8 lg:bottom-[-64px] pointer-events-none select-none z-0 opacity-40 lg:opacity-100 w-[140px] lg:w-[280px]">
            <Image
              src="/mascots/tiger_contact.png"
              alt="Tiger Contact Mascot"
              width={280}
              height={280}
              priority
              className="object-contain w-full h-auto"
            />
          </div>

          <div className="relative z-10">
            <div className="flex justify-center gap-2 text-xs text-gray-500 font-semibold font-inter">
              <Link href="/" className="hover:text-brand-orange">Home</Link>
              <span>/</span>
              <span className="text-brand-navy">Contact</span>
            </div>
            <h1 className="font-sniglet font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-navy mt-4 px-2">
              Contact the Safari Camp 🌿
            </h1>
            <p className="font-inter text-gray-600 text-sm sm:text-base lg:text-lg max-w-xl mx-auto leading-relaxed mt-3 px-4">
              Connect With Us — <span className="text-highlight-orange block sm:inline mt-1 sm:mt-0">Online Sessions from Coimbatore</span>
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <SectionWrapper className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left: Contact Info + Map */}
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
                      <span className="font-inter text-sm text-gray-600 block">
                        <strong>Holidays:</strong> 10:00 AM – 6:00 PM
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

            {/* Right: Full Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-brand-bg/30 p-6 md:p-8 rounded-3xl border border-gray-100 shadow-md">
                <h2 className="font-sniglet font-bold text-2xl text-brand-navy mb-4">
                  Send a Message 🦁
                </h2>
                <p className="font-inter text-gray-600 text-sm mb-6 leading-relaxed">
                  Fill in your details below. Once you click submit, we will save your request and open WhatsApp to directly start the conversation.
                </p>
                <EnquiryForm coursePreselect={preselectVal} />
              </div>
            </div>

          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
