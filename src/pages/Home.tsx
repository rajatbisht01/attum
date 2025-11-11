import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PremiumCard from "@/components/PremiumCard";
import { ArrowRight, Code, Shield, Sparkles, Cloud, Database, Lock, Brain, Layout, Cpu, CheckCircle2, Zap, Award, Globe } from "lucide-react";
import Offering from "@/components/Offering";

const Home = () => {
  const pillars = [
    {
      icon: Code,
      title: "Engineering & Core Build",
      description: "Building robust foundations and scalable platforms for enterprises into Platform Development, Cloud Engineering, Data Analytics and Integrations.",
      gradient: "from-orange-500 via-orange-400 to-amber-400",
    },
    {
      icon: Shield,
      title: "Quality, Security & Trust",
      description: "Ensuring resilience, performance, and enterprise-grade assurance through Product Testing, Quality Engineering & Product Performance and Cybersecurity.",
      gradient: "from-primary-dark via-primary to-orange-400",
    },
    {
      icon: Sparkles,
      title: "Innovation & Experience",
      description: "Shaping next-generation customer journeys and future-ready capabilities, by diving into AI, ML, RPA, Blockchain & Web3, and UI/UX Design Engineering.",
      gradient: "from-amber-500 via-orange-400 to-primary-light",
    },
  ];

  const coreServices = [
    {
      icon: Code,
      title: "Software Development & Cloud Engineering",
      description: "Enterprise-grade applications with full-stack engineering, microservices, API-first solutions, and mobile/web platforms with AWS, Azure, and GCP expertise.",
      gradient: "from-orange-500 to-amber-500",
    },
    {
      icon: Database,
      title: "Data Engineering & Analytics",
      description: "Robust data pipelines for real-time processing, streaming, and integration. From data lakes to BI platforms, empowering actionable insights.",
      gradient: "from-primary to-orange-400",
    },
    {
      icon: Cloud,
      title: "Digital Platforms & Integration",
      description: "Modernize enterprise ecosystems with middleware, APIs, ERP, CRM integrations ensuring seamless interoperability between legacy and modern systems.",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      icon: Lock,
      title: "Cybersecurity & Risk Management",
      description: "Safeguard organizations with SOC resourcing, IAM, zero-trust frameworks, penetration testing, and regulatory compliance.",
      gradient: "from-orange-600 to-primary-dark",
    },
    {
      icon: Brain,
      title: "AI, ML & Automation",
      description: "Leverage predictive analytics, NLP, computer vision, and Generative AI combined with RPA platforms to streamline processes and workflows.",
      gradient: "from-primary-light to-amber-400",
    },
    {
      icon: Layout,
      title: "UI/UX & Design Engineering",
      description: "Human-centered design, modern front-end frameworks, and seamless digital customer journeys that deliver exceptional experiences.",
      gradient: "from-orange-400 to-amber-500",
    },
  ];

  const stats = [
    { icon: Award, value: "10+", label: "Years of Excellence" },
    { icon: Globe, value: "100+", label: "Projects Delivered" },
    { icon: Cpu, value: "50+", label: "Expert Specialists" },
    { icon: Zap, value: "4", label: "Global Offices" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Ultra Premium */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        {/* Floating orbs */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-primary-light/20 rounded-full blur-3xl"
        />
        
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
              <span className="text-primary font-bold text-sm uppercase tracking-wider">Your ONE-stop technology resourcing partner</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-[1.1] tracking-tight"
            >
              Technology Resourcing.{" "}
              <span className="relative inline-block">
                <span className="text-gradient">Simplified.</span>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-primary to-primary-light opacity-30 blur-sm"
                />
              </span>{" "}
              <span className="text-gradient">Scaled.</span>{" "}
              <span className="text-gradient">Specialized.</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-medium"
            >
              We bring together specialized Centers of Excellence to deliver end-to-end technology resourcing across the full digital lifecycle.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button asChild size="lg" className="text-lg px-10 py-7 rounded-2xl shadow-2xl relative overflow-hidden group">
                  <Link to="/contact">
                    <span className="relative z-10 flex items-center gap-2">
                      Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-light to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button asChild size="lg" variant="outline" className="text-lg px-10 py-7 rounded-2xl border-2 hover:border-primary/50 backdrop-blur-sm">
                  <Link to="/offerings">Explore Services</Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-24"
          >
            <div className="glass-effect rounded-3xl p-8 premium-shadow-lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                    className="text-center group"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-light mb-3 group-hover:scale-110 transition-transform duration-300">
                      <stat.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-4xl font-black text-gradient mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Three Pillars - Premium Design */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-4"
            >
              Three Strategic Pillars
            </motion.span>
            <h2 className="text-5xl sm:text-6xl font-black mb-6 text-gradient">
              Complete Digital Lifecycle
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Structured expertise across the complete technology spectrum
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <PremiumCard
                key={index}
                icon={pillar.icon}
                title={pillar.title}
                description={pillar.description}
                gradient={pillar.gradient}
                delay={index * 0.2}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Partner Section */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-50" />
        
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-4">
                Decade of Excellence
              </span>
              <h2 className="text-5xl sm:text-6xl font-black mb-8 leading-tight">
                Trusted Technology{" "}
                <span className="text-gradient">Resourcing Partner</span>
              </h2>
              <div className="space-y-6 mb-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With over a decade of proven expertise, ATTUM has empowered enterprises across industries to build, scale, and innovate with confidence.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our Technology Resourcing services are rooted in specialized Centers of Excellence (CoEs) that bring the right talent, skills, and capabilities to every stage of the digital lifecycle.
                </p>
              </div>
              
              <div className="space-y-4">
                {["Driving software development", "Ensuring quality and security", "Pioneering innovation", "Enabling business outcomes"].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg font-semibold group-hover:text-primary transition-colors">{item}</span>
                  </motion.div>
                ))}
              </div>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-bold mt-8 text-foreground"
              >
                At ATTUM, we don't just provide resources —{" "}
                <span className="text-gradient">we enable outcomes.</span>
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative h-full min-h-[600px] rounded-3xl overflow-hidden glass-effect premium-shadow-lg p-12">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary-light/10" />
                
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="space-y-8">
                    {[
                      { num: "01", title: "10+ Years", desc: "Industry Experience", color: "from-orange-500 to-amber-500" },
                      { num: "02", title: "Global", desc: "Presence & Reach", color: "from-primary to-orange-400" },
                      { num: "03", title: "Expert", desc: "Specialized Teams", color: "from-amber-500 to-orange-500" },
                      { num: "04", title: "Proven", desc: "Track Record", color: "from-orange-600 to-primary-dark" },
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.15, duration: 0.5 }}
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-6 bg-background/80 backdrop-blur-sm p-6 rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 premium-shadow group"
                      >
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-black text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                          {item.num}
                        </div>
                        <div>
                          <div className="text-2xl font-black mb-1 group-hover:text-gradient transition-all">{item.title}</div>
                          <div className="text-muted-foreground font-medium">{item.desc}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-4">
              Comprehensive Solutions
            </span>
            <h2 className="text-5xl sm:text-6xl font-black mb-6 text-gradient">
              Core Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              End-to-end technology solutions for modern enterprises
            </p>
          </motion.div>
           <Offering/>
          {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <PremiumCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                gradient={service.gradient}
                delay={index * 0.1}
              />
            ))}
          </div> */}
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-orange-500 to-primary-light" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />
        
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center text-white max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", duration: 0.8 }}
              className="inline-flex mt-4 items-center justify-center w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm mb-8"
            >
              <Zap className="w-10 h-10 text-white" />
            </motion.div>
            
            <h2 className="text-5xl sm:text-6xl font-black mb-8 leading-tight">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-12 text-white/90 leading-relaxed max-w-2xl mx-auto">
              Let's discuss how ATTUM can help you build, secure, and innovate with confidence. Partner with us for world-class technology solutions.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild size="lg" variant="secondary" className="text-lg px-12 py-7 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 font-bold">
                <Link to="/contact">
                  Contact Us Today <ArrowRight className="ml-2 w-6 h-6" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
