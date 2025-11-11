"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Code, Cloud, Database, Network, 
  TestTube, Gauge, Shield, 
  Brain, Bot, Blocks, Lightbulb, Layout, Server,
  CheckCircle2
} from "lucide-react";

const Offerings = () => {
  const [activeTab, setActiveTab] = useState("engineering"); // controlled state

  const pillars = [
    {
      id: "engineering",
      title: "Engineering & Core Build",
      description:
        "Building the foundations of modern enterprises — delivering scalable, reliable, and future-ready engineering capabilities.",
      icon: Code,
      gradient: "from-orange-500 via-orange-400 to-amber-400",
      offerings: [
        {
          icon: Code,
          title: "Software Development CoE",
          items: [
            "Full-stack engineering (Java, .NET, Python, Node.js)",
            "Microservices and API-first architecture",
            "Mobile and web application development",
            "Agile and DevSecOps-aligned practices",
          ],
        },
        {
          icon: Cloud,
          title: "Cloud Engineering CoE",
          items: [
            "Cloud-native engineering across AWS, Azure, GCP",
            "DevOps, SRE, and infrastructure-as-code expertise",
            "Hybrid and multi-cloud enablement",
            "Containerization and orchestration (Docker, Kubernetes)",
          ],
        },
        {
          icon: Database,
          title: "Data Engineering & Analytics CoE",
          items: [
            "Real-time data streaming, ETL pipelines",
            "Data lakes and warehouses (Snowflake, Databricks, BigQuery)",
            "Business Intelligence (BI) dashboards and reporting",
            "Advanced data governance and quality frameworks",
          ],
        },
        {
          icon: Network,
          title: "Digital Platforms & Integration CoE",
          items: [
            "API development, management, and orchestration",
            "Middleware and microservices integration",
            "Enterprise system integration (ERP, CRM, Core Banking)",
            "Legacy modernization and interoperability solutions",
          ],
        },
      ],
    },
    {
      id: "quality",
      title: "Quality, Security & Trust",
      description:
        "Ensuring that technology works reliably, securely, and at scale with advanced testing and cybersecurity.",
      icon: Shield,
      gradient: "from-primary-dark via-primary to-orange-400",
      offerings: [
        {
          icon: TestTube,
          title: "Product Testing CoE",
          items: [
            "Functional, regression, and end-to-end testing",
            "Test automation (Selenium, Cypress, Appium)",
            "Continuous testing in CI/CD pipelines",
            "Mobile, web, and cross-platform QA",
          ],
        },
        {
          icon: Gauge,
          title: "Quality Engineering & Performance CoE",
          items: [
            "Load, stress, and scalability testing",
            "Automation frameworks for performance validation",
            "Continuous quality monitoring",
            "DevOps-integrated performance engineering",
          ],
        },
        {
          icon: Shield,
          title: "Cybersecurity & Risk CoE",
          items: [
            "Threat detection and penetration testing",
            "Security Operations Center (SOC) resourcing",
            "Identity & Access Management (IAM) and zero-trust",
            "Regulatory compliance (ISO 27001, NIST, GDPR)",
            "Cloud security, data encryption, and vulnerability management",
          ],
        },
      ],
    },
    {
      id: "innovation",
      title: "Innovation & Experience",
      description:
        "Empowering enterprises to innovate, differentiate, and deliver superior experiences with next-generation technologies.",
      icon: Lightbulb,
      gradient: "from-amber-500 via-orange-400 to-primary-light",
      offerings: [
        {
          icon: Brain,
          title: "Artificial Intelligence & Machine Learning CoE",
          items: [
            "Predictive analytics, forecasting, and recommendation engines",
            "Natural Language Processing (NLP) and chatbots",
            "Computer vision and image recognition",
            "Generative AI for automation and content creation",
          ],
        },
        {
          icon: Bot,
          title: "Robotic Process Automation (RPA) CoE",
          items: [
            "End-to-end automation using UiPath, Automation Anywhere, Blue Prism",
            "Cognitive automation with AI + RPA",
            "Business process optimization and orchestration",
          ],
        },
        {
          icon: Blocks,
          title: "Blockchain & Web3 CoE",
          items: [
            "Smart contracts and decentralized apps",
            "Digital identity, tokenization, and DeFi platforms",
            "Blockchain integration for finance, supply chain, and logistics",
          ],
        },
        {
          icon: Lightbulb,
          title: "Emerging Tech & Innovation CoE",
          items: [
            "AR/VR for immersive experiences",
            "IoT and edge computing solutions",
            "Digital twins for simulation and optimization",
          ],
        },
        {
          icon: Layout,
          title: "UI/UX & Design Engineering CoE",
          items: [
            "Human-centered product design",
            "Front-end frameworks (React, Angular, Vue)",
            "Seamless digital customer journeys",
          ],
        },
        {
          icon: Server,
          title: "Enterprise Applications CoE",
          items: [
            "Implementation and support for SAP, Oracle, Microsoft Dynamics, Salesforce, Temenos",
            "Integration with digital channels and platforms",
            "Application lifecycle management and modernization",
          ],
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen ">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 gradient-mesh" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        <div className="container mx-auto relative z-10 text-center max-w-5xl">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block text-primary font-bold text-sm uppercase tracking-wider mb-6"
          >
            Our Offerings
          </motion.span>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-[1.1]">
            Comprehensive <span className="text-gradient">Technology Services</span>
          </h1>

          <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Specialized Centers of Excellence delivering end-to-end technology resourcing across three strategic pillars
          </p>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto gap-4 bg-transparent mb-16 p-0">
              {pillars.map((pillar) => (
                <TabsTrigger
                  key={pillar.id}
                  value={pillar.id}
                  className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-primary-light data-[state=active]:text-white h-auto py-6 px-6 text-left flex items-start gap-4 rounded-2xl border-2 border-border/50 hover:border-primary/30 transition-all duration-300 data-[state=active]:shadow-xl data-[state=active]:scale-105"
                >
                  <div className="w-12 h-12 rounded-xl bg-background/20 flex items-center justify-center flex-shrink-0">
                    <pillar.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-black text-lg mb-1">{pillar.title}</div>
                    {/* <div className="text-xs opacity-80 hidden lg:block font-medium text-wrap">
                      {pillar.description}
                    </div> */}
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>

            {pillars.map((pillar) => (
              <TabsContent key={pillar.id} value={pillar.id} forceMount>
                {activeTab === pillar.id && (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mb-12 glass-effect rounded-3xl overflow-hidden border-2 border-primary/20 premium-shadow-lg">
                      <div className="p-12 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl" />
                        <div className="flex items-start gap-8 relative z-10">
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center flex-shrink-0 shadow-2xl`}
                          >
                            <pillar.icon className="w-12 h-12 text-white" />
                          </motion.div>
                          <div className="flex-1">
                            <h2 className="text-4xl sm:text-5xl font-black mb-4">{pillar.title}</h2>
                            <p className="text-xl text-muted-foreground leading-relaxed">{pillar.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                      {pillar.offerings.map((offering, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          whileHover={{ y: -8 }}
                        >
                          <Card className="h-full overflow-hidden border-2 border-border/50 hover:border-primary/30 transition-all duration-500 premium-shadow hover:premium-shadow-lg group relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary-light/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <CardContent className="p-8 relative z-10">
                              <div className="flex items-start gap-5 mb-6">
                                <motion.div
                                  whileHover={{ scale: 1.1, rotate: 5 }}
                                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pillar.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                                >
                                  <offering.icon className="w-8 h-8 text-white" />
                                </motion.div>
                                <h3 className="text-2xl font-black group-hover:text-gradient transition-all pt-3">
                                  {offering.title}
                                </h3>
                              </div>
                              <ul className="space-y-3">
                                {offering.items.map((item, i) => (
                                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                                    <span className="text-base leading-relaxed font-medium">{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  );
};

export default Offerings;
