import type { Metadata } from 'next';
import EnquiryForm from '@/components/common/EnquiryForm';
import SectionWrapper from '@/components/common/SectionWrapper';
import { getBreadcrumbSchema, getLocalBusinessSchema } from '@/lib/schema';
import ContactHero from '@/components/contact/ContactHero';
import ContactInfo from '@/components/contact/ContactInfo';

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

      <ContactHero />

      {/* Main Grid */}
      <SectionWrapper className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            <ContactInfo />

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
