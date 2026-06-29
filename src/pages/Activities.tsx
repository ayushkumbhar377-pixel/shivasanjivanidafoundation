import { motion } from 'motion/react';
import { BookOpen, Users, Leaf, HeartPulse, GraduationCap, Globe } from 'lucide-react';

export function Activities() {
  const activities = [
    {
      title: "Education",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600",
      items: [
        "Educational support for students",
        "Scholarship assistance",
        "Book and stationery distribution",
        "Digital education programs"
      ]
    },
    {
      title: "Women Empowerment",
      icon: Users,
      color: "bg-purple-50 text-purple-600",
      items: [
        "Skill development training",
        "Entrepreneurship guidance",
        "Financial literacy programs",
        "Self-help group support"
      ]
    },
    {
      title: "Youth Development",
      icon: GraduationCap,
      color: "bg-amber-50 text-amber-600",
      items: [
        "Career counseling",
        "Personality development",
        "Leadership training",
        "Employment guidance"
      ]
    },
    {
      title: "Health Initiatives",
      icon: HeartPulse,
      color: "bg-rose-50 text-rose-600",
      items: [
        "Free health camps",
        "Blood donation drives",
        "Medical awareness programs",
        "Nutrition awareness"
      ]
    },
    {
      title: "Environment",
      icon: Leaf,
      color: "bg-emerald-50 text-emerald-600",
      items: [
        "Tree plantation drives",
        "Clean village campaigns",
        "Plastic-free awareness",
        "Water conservation programs"
      ]
    },
    {
      title: "Community Welfare",
      icon: Globe,
      color: "bg-indigo-50 text-indigo-600",
      items: [
        "Disaster relief support",
        "Food distribution",
        "Social awareness campaigns",
        "Community development initiatives"
      ]
    }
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
            Our Activities
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            A comprehensive look at our programs dedicated to education, empowerment, health, and environmental sustainability.
          </motion.p>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-navy-900 mb-4">Our Objectives</h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
            {[
              "Educational Development", "Digital Literacy", "Skill Development", 
              "Women's Empowerment", "Youth Leadership", "Child Welfare", 
              "Healthcare Awareness", "Blood Donation Camps", "Tree Plantation Programs", 
              "Environmental Conservation", "Career Guidance", "Social Welfare Activities", 
              "Rural Development", "Community Awareness Programs"
            ].map((objective, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="inline-block px-5 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-gray-700 font-medium text-sm hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 transition-colors cursor-default"
              >
                {objective}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${activity.color}`}>
                  <activity.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-navy-900 mb-6">{activity.title}</h3>
                <ul className="space-y-4">
                  {activity.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0" />
                      <span className="text-gray-600 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
