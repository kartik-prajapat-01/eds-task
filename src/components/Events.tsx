import { motion } from 'framer-motion';

const Events = () => {
  const events = [
    {
      title: 'Hackwave3.0 - Hackathon 2026',
      date: 'March 15-16, 2026',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=800',
      description: '48-hour coding challenge to build innovative solutions',
    },
    {
      title: 'Web3 Workshop Series',
      date: 'December 5, 2025',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800',
      description: 'Deep dive into blockchain development',
    },
    {
      title: 'Tech Talk: AI & ML',
      date: 'November 20, 2025',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800',
      description: 'Expert speakers discuss the future of AI',
    },
  ];

  return (
    <motion.section
      id="events"
      className="py-20 px-4"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
          Upcoming Events
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              className="rounded-2xl overflow-hidden bg-card border border-border shadow-lg hover:shadow-xl transition-all hover:scale-105"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 * index }}
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-card-foreground">
                  {event.title}
                </h3>
                <p className="text-primary font-semibold mb-3">{event.date}</p>
                <p className="text-muted-foreground">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Events;
