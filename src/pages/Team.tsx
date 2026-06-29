import { motion } from 'motion/react';
import { UserCircle2 } from 'lucide-react';

export function Team() {
  const directors = [
    { name: "Mr. Sachin Baburao Kumbhar", role: "Director" },
    { name: "Mr. Vinayak Sampatrao Patil", role: "Director" },
    { name: "Mr. Ranjit Mohan Patil", role: "Director" },
    { name: "Mrs. Sheela Sarjerao Patil", role: "Director" },
    { name: "Mr. Amol Tukaram Patil", role: "Director" }
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Page Header */}
      <section className="bg-navy-50 py-20 border-b border-navy-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-serif text-navy-900 mb-6"
          >
            Board of Directors
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            Meet the dedicated leadership team driving the vision and mission of Shivsanjivani Dnyan Foundation.
          </motion.p>
        </div>
      </section>

      {/* Directors Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {directors.map((director, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 border border-gray-100 rounded-3xl p-8 text-center hover:bg-white hover:shadow-lg transition-all duration-300 group"
              >
                <div className="mx-auto w-24 h-24 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  <UserCircle2 className="w-12 h-12" />
                </div>
                <h3 className="text-xl font-bold font-serif text-navy-900 mb-2">{director.name}</h3>
                <p className="text-brand-600 font-medium uppercase tracking-wider text-sm">{director.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
