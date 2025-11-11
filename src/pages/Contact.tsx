import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, Sparkles } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Locations",
      content: "Dubai (UAE), Noida (India), Bangalore (India), Belgium",
      gradient: "from-orange-500 to-amber-500",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contact@attum.one",
      link: "mailto:contact@attum.one",
      gradient: "from-primary to-orange-400",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+971-524882602",
      link: "tel:+971524882602",
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <section className="relative  pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-primary-light/10 border border-primary/20 px-6 py-3 rounded-full mb-8 backdrop-blur-sm"
            >
              <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Get In Touch</span>
            </motion.div>
            
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-[1.1]">
              Let's{" "}
              <span className="text-gradient">Work Together</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              Ready to transform your business with world-class technology solutions? Reach out to discuss your project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full border-2 border-border/50 hover:border-primary/30 transition-all duration-500 premium-shadow hover:premium-shadow-lg group">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${info.gradient} flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    >
                      <info.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-gradient transition-all">{info.title}</h3>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-muted-foreground hover:text-primary transition-colors text-lg font-medium"
                      >
                        {info.content}
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-lg font-medium">{info.content}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="border-2 border-primary/20 premium-shadow-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary-light/5" />
              <CardContent className="p-12 md:p-16 relative z-10">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-black mb-4 text-gradient">Send Us a Message</h2>
                  <p className="text-muted-foreground text-lg">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-bold">First Name *</label>
                      <Input id="firstName" placeholder="John" required className="border-2 h-12" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-bold">Last Name *</label>
                      <Input id="lastName" placeholder="Doe" required className="border-2 h-12" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold">Email *</label>
                    <Input id="email" type="email" placeholder="john.doe@example.com" required className="border-2 h-12" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company" className="text-sm font-bold">Company</label>
                    <Input id="company" placeholder="Your Company Name" className="border-2 h-12" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold">Phone</label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="border-2 h-12" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold">Message *</label>
                    <Textarea id="message" placeholder="Tell us about your project..." required rows={6} className="border-2 resize-none" />
                  </div>

                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button type="submit" size="lg" className="w-full text-lg py-6 shadow-xl">
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-4">Worldwide</span>
            <h2 className="text-5xl font-black mb-6 text-gradient">Global Presence</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              With offices across multiple continents, we're positioned to serve clients worldwide
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Dubai, UAE", "Noida, India", "Bangalore, India", "Belgium"].map((location, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ y: -8 }}
              >
                <Card className="hover:border-primary/30 transition-all duration-300 premium-shadow hover:premium-shadow-lg">
                  <CardContent className="p-8 text-center">
                    <MapPin className="w-10 h-10 text-primary mx-auto mb-4" />
                    <p className="font-bold text-lg">{location}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
