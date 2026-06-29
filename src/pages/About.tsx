import { motion } from 'motion/react';
import { Target, Lightbulb, Heart, ShieldCheck, TreePine, Recycle } from 'lucide-react';

export function About() {
  const values = [
    { name: 'Integrity', icon: ShieldCheck },
    { name: 'Transparency', icon: Target },
    { name: 'Equality', icon: Heart },
    { name: 'Compassion', icon: Heart },
    { name: 'Service', icon: Heart },
    { name: 'Innovation', icon: Lightbulb },
    { name: 'Sustainability', icon: Recycle },
    { name: 'Community Participation', icon: TreePine },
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
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            A registered charitable foundation dedicated to serving society through educational, social, environmental, and humanitarian initiatives.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
            <p className="text-xl leading-relaxed text-gray-800 font-medium text-center max-w-4xl mx-auto">
              We aim to bridge social and educational gaps by organizing awareness programs, skill development workshops, healthcare initiatives, environmental campaigns, and community development activities.
            </p>
            <p className="text-center text-lg max-w-3xl mx-auto pb-12 border-b border-gray-100">
              The foundation believes that every individual deserves equal opportunities to learn, grow, and live with dignity.
            </p>

            <div className="grid md:grid-cols-2 gap-16 py-12">
              {/* Vision */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-brand-50 p-10 rounded-3xl"
              >
                <div className="w-14 h-14 bg-brand-100 rounded-2xl flex items-center justify-center mb-6 text-brand-600">
                  <Lightbulb className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold font-serif text-navy-900 mb-6">Our Vision</h2>
                <p className="leading-relaxed">
                  To create an educated, empowered, healthy, and self-reliant society through quality education, innovation, social responsibility, and sustainable community development.
                </p>
              </motion.div>

              {/* Mission */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-navy-50 p-10 rounded-3xl"
              >
                <div className="w-14 h-14 bg-navy-100 rounded-2xl flex items-center justify-center mb-6 text-navy-600">
                  <Target className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold font-serif text-navy-900 mb-6">Our Mission</h2>
                <ul className="space-y-3">
                  {[
                    "Promote quality education for all.",
                    "Support underprivileged children and families.",
                    "Encourage skill development and employment opportunities.",
                    "Empower women and youth.",
                    "Improve healthcare awareness.",
                    "Protect the environment through sustainable initiatives.",
                    "Strengthen rural and urban community development."
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-navy-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-navy-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">The principles that guide our work and organization.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((value, i) => (
              <motion.div
                key={value.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white p-6 rounded-2xl text-center shadow-sm border border-gray-100 flex flex-col items-center gap-4 hover:shadow-md transition-shadow"
              >
                <div className="p-3 bg-brand-50 text-brand-600 rounded-full">
                  <value.icon className="w-6 h-6" />
                </div>
                <span className="font-semibold text-gray-900">{value.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-navy-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-serif mb-12">Why Choose Us?</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10 text-left">
            {[
              "Dedicated to Social Welfare",
              "Community-Centered Approach",
              "Transparent Administration",
              "Sustainable Development Programs",
              "Educational Excellence",
              "Experienced Leadership Team",
              "Focus on Rural and Urban Development"
            ].map((reason, i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="mt-1 p-1 bg-brand-500/20 text-brand-400 rounded-full shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-lg text-gray-300">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
