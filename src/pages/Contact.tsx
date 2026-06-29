import { motion } from 'motion/react';
import { Mail, MapPin, Heart, Users, HandHeart, Briefcase, Phone, MessageCircle } from 'lucide-react';

export function Contact() {
  const supportWays = [
    { title: 'Volunteering', icon: Users, desc: 'Join our team on the ground and help execute our community programs.' },
    { title: 'Donating', icon: Heart, desc: 'Make a financial contribution to support our ongoing initiatives.' },
    { title: 'Sponsoring Programs', icon: HandHeart, desc: 'Sponsor specific educational or healthcare drives.' },
    { title: 'Partnering with Us', icon: Briefcase, desc: 'Corporate partnerships for sustainable CSR activities.' }
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Page Header */}
      <section className="bg-brand-50 py-20 border-b border-brand-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-serif text-navy-900 mb-6"
          >
            Get Involved & Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            Whether you want to volunteer, donate, or partner with us, your support helps create lasting social change.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Get Involved */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold font-serif text-navy-900 mb-8">Support Our Mission</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We believe that collective action is the key to meaningful change. There are several ways you can contribute to the Shivsanjivani Dnyan Foundation:
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {supportWays.map((way, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-brand-200 hover:bg-brand-50 transition-colors group">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 text-brand-600 shadow-sm group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <way.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{way.title}</h3>
                    <p className="text-sm text-gray-600">{way.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-navy-900 text-white p-8 rounded-3xl text-center">
                <Heart className="w-10 h-10 text-brand-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold font-serif mb-4">Ready to make a difference?</h3>
                <p className="text-navy-200 mb-6 text-sm">Contact us directly to discuss how you can contribute or to request bank details for donations.</p>
                <a href="mailto:sachin_kumbhar@yahoo.co.in" className="inline-block px-8 py-3 rounded-full bg-brand-500 text-white font-medium hover:bg-brand-400 transition-colors">
                  Contact Us Now
                </a>
              </div>
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:pl-12"
            >
              <h2 className="text-3xl font-bold font-serif text-navy-900 mb-8">Contact Information</h2>
              
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 space-y-8 relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-bl-full -z-10" />

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center shrink-0 text-brand-600">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Registered Office Address</h3>
                    <p className="text-gray-600 leading-relaxed">
                      House No. 2,<br />
                      A/P Jinti, Karad,<br />
                      Jinti (Ond), Satara,<br />
                      Karad, Maharashtra – 415111<br />
                      India
                    </p>
                  </div>
                </div>

                <div className="h-px bg-gray-100 w-full" />

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center shrink-0 text-brand-600">
                    <Mail className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Email Address</h3>
                    <a href="mailto:sachin_kumbhar@yahoo.co.in" className="text-brand-600 hover:text-brand-700 font-medium transition-colors">
                      sachin_kumbhar@yahoo.co.in
                    </a>
                  </div>
                </div>

                <div className="h-px bg-gray-100 w-full" />

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center shrink-0 text-brand-600">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Phone Number</h3>
                    <a href="tel:+919766661725" className="text-brand-600 hover:text-brand-700 font-medium transition-colors">
                      +91 9766661725
                    </a>
                  </div>
                </div>

                <div className="h-px bg-gray-100 w-full" />

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center shrink-0 text-gray-600">
                    <Briefcase className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Registration Details</h3>
                    <p className="text-gray-600">ROC Pune</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100 mt-8">
                  <a
                    href="https://wa.me/919766661725"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-6 h-6" />
                    <span className="text-xs font-semibold">WhatsApp</span>
                  </a>
                  <a
                    href="tel:+919766661725"
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <Phone className="w-6 h-6" />
                    <span className="text-xs font-semibold">Call</span>
                  </a>
                  <a
                    href="https://maps.google.com/?q=Jinti,Karad,Satara,Maharashtra,415111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-amber-50 text-amber-600 hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <MapPin className="w-6 h-6" />
                    <span className="text-xs font-semibold">Location</span>
                  </a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
