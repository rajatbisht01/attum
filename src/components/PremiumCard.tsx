import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface PremiumCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
  delay?: number;
  children?: ReactNode;
}

const PremiumCard = ({ icon: Icon, title, description, gradient = "from-primary to-primary-light", delay = 0, children }: PremiumCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="relative h-full overflow-hidden border-2 border-border/50 hover:border-primary/30 transition-all duration-500 premium-shadow hover:premium-shadow-lg group">
        {/* Gradient overlay on hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
        
        {/* Glow effect */}
        <div className="absolute -inset-px bg-gradient-to-br from-primary/20 via-transparent to-primary-light/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
        
        <CardContent className="relative p-8 space-y-4">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
          >
            <Icon className="w-8 h-8 text-white" />
          </motion.div>
          
          <h3 className="text-2xl font-bold group-hover:text-gradient transition-all duration-300">
            {title}
          </h3>
          
          <p className="text-muted-foreground leading-relaxed text-base">
            {description}
          </p>
          
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default PremiumCard;
