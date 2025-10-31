import { useEffect, useMemo, useState } from 'react';
import { Terminal, Users, Code } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Hero = () => {
  const features = [
    {
      icon: Terminal,
      title: 'Technical Workshops',
      description: 'Learn from industry experts',
    },
    {
      icon: Users,
      title: 'Networking',
      description: 'Connect with fellow developers',
    },
    {
      icon: Code,
      title: 'Hackathons',
      description: 'Build amazing projects',
    },
  ];

  const rotatingWords = useMemo(
    () => ['Hackathons', 'Workshops', 'Mentorship', 'Prizes', 'Networking'],
    []
  );

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 1800);
    return () => clearInterval(id);
  }, [rotatingWords.length]);

  return (
    <section className="relative overflow-hidden min-h-[calc(100svh-4rem)] flex items-center px-4 py-16">
      <div
        className="absolute inset-0 bg-center bg-no-repeat opacity-10 pointer-events-none"
        style={{ backgroundImage: "url(/assets/apple-touch-icon.png)", backgroundSize: '50% auto' }}
      />
      <div className="relative z-10 container mx-auto text-center">
        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Welcome to{' '}
          <span className="text-primary">Echelon Dev Society</span>
          <br className="hidden md:block" />
          <span className="text-muted-foreground text-2xl md:text-3xl font-medium">
            Build for{' '}
            <span className="inline-block relative w-[12ch] h-[1em] align-baseline whitespace-nowrap">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  className="absolute inset-0 flex items-center justify-center text-foreground"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  {rotatingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.h1>

        <motion.p
          className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        >
          A community of passionate developers building the future through code, collaboration, and innovation.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto pt-10">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              className="p-8 rounded-2xl bg-card border border-border shadow-lg hover:shadow-xl transition-all hover:scale-105"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 * idx }}
            >
              <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2 text-card-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
