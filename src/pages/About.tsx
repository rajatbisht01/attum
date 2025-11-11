import { motion } from "framer-motion";
import PremiumCard from "@/components/PremiumCard";
import { Code, Shield, Sparkles, Target, Users, Award, Rocket, TrendingUp, Heart, Globe2 } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Mission Driven",
      description: "Empowering enterprises to build, secure, and innovate with world-class technology resourcing solutions that deliver measurable outcomes.",
      gradient: "from-orange-500 to-amber-500",
    },
    {
      icon: Users,
      title: "Expert Teams",
      description: "Dedicated professionals with deep expertise across all technology domains, committed to excellence in every engagement.",
      gradient: "from-primary to-orange-400",
    },
    {
      icon: Award,
      title: "Proven Excellence",
      description: "Over a decade of delivering successful outcomes for enterprises across the globe with unmatched quality and reliability.",
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  const pillars = [
    {
      icon: Code,
      title: "Engineering & Core Build",
      description: "Our services empower businesses to modernize and scale their digital foundations. From full-stack development and cloud engineering to data pipelines and enterprise integrations, ATTUM provides the talent and expertise to deliver agile, reliable, and future-ready systems.",
      features: ["Full-stack development", "Cloud engineering", "Data pipelines", "Enterprise integrations"],
      gradient: "from-orange-500 via-orange-400 to-amber-400",
    },
    {
      icon: Shield,
      title: "Quality, Security & Trust",
      description: "We ensure your technology works at scale with confidence. ATTUM provides testing, performance engineering, and cybersecurity solutions including SOC resourcing, IAM, and zero-trust frameworks — ensuring compliance, resilience, and long-term business continuity.",
      features: ["Testing & QA", "Performance engineering", "SOC resourcing", "Zero-trust frameworks"],
      gradient: "from-primary-dark via-primary to-orange-400",
    },
    {
      icon: Sparkles,
      title: "Innovation & Experience",
      description: "Shaping next-generation customer journeys and future-ready capabilities through cutting-edge technologies and human-centered design approaches that drive business transformation and competitive advantage.",
      features: ["AI & Machine Learning", "Robotic Process Automation", "Blockchain & Web3", "UI/UX Design"],
      gradient: "from-amber-500 via-orange-400 to-primary-light",
    },
  ];

  const companyValues = [
    { icon: Rocket, label: "Innovation First", color: "from-orange-500 to-amber-500" },
    { icon: TrendingUp, label: "Growth Mindset", color: "from-primary to-orange-400" },
    { icon: Heart, label: "Client Success", color: "from-amber-500 to-orange-500" },
    { icon: Globe2, label: "Global Impact", color: "from-orange-600 to-primary-dark" },
  ];

  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-6"
            >
              About ATTUM
            </motion.span>
            
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-[1.1]">
              Get the Right{" "}
              <span className="text-gradient">Technology Solutions</span>{" "}
              For Your Business
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              We are a dedicated team of technology experts focused on helping enterprises build, secure, and innovate. With over a decade of experience in software development, cloud, data, and emerging technologies, ATTUM delivers resourcing solutions that drive real outcomes and enable sustainable growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Values Icons */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="text-center group"
              >
                <div className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br ${value.color} mb-4 shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110`}>
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <p className="font-bold text-lg group-hover:text-gradient transition-all">{value.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-4">
              Our Core Values
            </span>
            <h2 className="text-5xl sm:text-6xl font-black mb-6 text-gradient">
              What Drives Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our commitment to excellence and innovation in every engagement
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <PremiumCard
                key={index}
                icon={value.icon}
                title={value.title}
                description={value.description}
                gradient={value.gradient}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pillars Deep Dive */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-4">
              Service Excellence
            </span>
            <h2 className="text-5xl sm:text-6xl font-black mb-6 text-gradient">
              Our Service Pillars
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Three comprehensive pillars covering the complete technology lifecycle
            </p>
          </motion.div>

          <div className="space-y-12">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="relative"
              >
                <div className="glass-effect rounded-3xl overflow-hidden border-2 border-border/50 hover:border-primary/30 transition-all duration-500 premium-shadow-lg group">
                  <div className="grid lg:grid-cols-3 gap-0">
                    {/* Icon and title section */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-12 flex flex-col justify-center">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl" />
                      
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center shadow-xl mb-6 relative z-10`}
                      >
                        <pillar.icon className="w-10 h-10 text-white" />
                      </motion.div>
                      
                      <h3 className="text-4xl font-black mb-6 relative z-10 group-hover:text-gradient transition-all">{pillar.title}</h3>
                      
                      <div className="flex flex-wrap gap-3 relative z-10">
                        {pillar.features.map((feature, i) => (
                          <motion.span
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold bg-gradient-to-r ${pillar.gradient} text-white shadow-lg`}
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Description section */}
                    <div className="lg:col-span-2 p-12 flex items-center">
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-orange-500 to-primary-light" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-black text-white mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-white/90">Delivering excellence across the globe</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "10+", label: "Years of Excellence" },
              { value: "100+", label: "Projects Delivered" },
              { value: "50+", label: "Expert Team Members" },
              { value: "4", label: "Global Locations" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, type: "spring" }}
                whileHover={{ y: -10 }}
                className="text-center group"
              >
                <div className="glass-effect rounded-3xl p-8 backdrop-blur-xl border-2 border-white/20 premium-shadow-lg hover:border-white/40 transition-all duration-300">
                  <div className="text-6xl md:text-7xl font-black text-white mb-3 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-white/90 text-lg font-semibold">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
