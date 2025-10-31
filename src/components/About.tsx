import { Code2, Users, Globe, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  const features = [
    {
      icon: Code2,
      title: 'Technical Excellence',
      description: 'We foster a culture of continuous learning and technical mastery across various programming languages and technologies.',
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Our vibrant community of developers, designers, and tech enthusiasts collaborate to solve real-world problems.',
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Through our projects and initiatives, we aim to make a lasting impact on the global tech ecosystem.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Hub',
      description: 'We provide a platform for members to experiment with cutting-edge technologies and innovative solutions.',
    },
  ];

  return (
    <motion.section
      id="about"
      className="py-20 px-4 bg-muted/30"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6">
          About Echelon Dev Society
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          Echelon Dev Society has grown into a thriving community of tech enthusiasts, developers, and innovators. 
          We believe in the power of collaboration and knowledge sharing to drive technological advancement.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary transition-all"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 * index }}
            >
              <feature.icon className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-lg font-bold mb-2 text-card-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default About;
