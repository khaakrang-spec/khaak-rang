import { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import ContactForm from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Contact Us | Khaak Rang',
};

export default function ContactPage() {
  return (
    <div className="container py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Contact Us</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-medium mb-6">Send us a message</h2>
            <ContactForm />
          </div>
          
          <div>
            <h2 className="text-xl font-medium mb-6">Our information</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <h3 className="font-medium">Khaak Rang</h3>
                  <p className="text-sm text-gray-600">
                    Kashmir Market, Afshan Colony<br />
                    Rawalpindi, Pakistan
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <h3 className="font-medium">Email Us</h3>
                  <p className="text-sm text-gray-600">
                    hello@khaakrang.com<br />
                    support@khaakrang.com
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 mt-1 text-primary" />
                <div>
                  <h3 className="font-medium">Call Us</h3>
                  <p className="text-sm text-gray-600">
                    +92 326 0344159<br />
                    Mon-Fri, 10 AM  to 10 PM
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.4556319662515!2d73.0219059740942!3d33.593480641817706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df947134eb7ce3%3A0xd235a066f8a91a3d!2sKashmir%20Market!5e0!3m2!1sen!2s!4v1753730657786!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




