import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import {
  CheckCircle,
  Users,
  BarChart3,
  Cloud,
  Shield,
  Zap,
  ArrowRight,
  Smartphone,
} from "lucide-react";

const features = [
  {
    icon: CheckCircle,
    title: "Smart Task Management",
    description:
      "AI prioritizes your tasks automatically. Focus on what matters most while the system handles scheduling.",
    badge: "AI Powered",
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Video calls, shared workspaces, and instant messaging in one place. No more app switching.",
    badge: "Team Favorite",
    color: "bg-green-500/20 text-green-400",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description:
      "See productivity trends, identify bottlenecks, and track team progress with visual dashboards.",
    badge: "Insights",
    color: "bg-purple-500/20 text-purple-400",
  },
  {
    icon: Cloud,
    title: "Cloud Sync",
    description:
      "Work offline, sync everywhere. Your data is always accessible and automatically backed up.",
    badge: "Always On",
    color: "bg-cyan-500/20 text-cyan-400",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-level encryption, SSO, and compliance with GDPR, SOC 2, and ISO 27001 standards.",
    badge: "Enterprise",
    color: "bg-red-500/20 text-red-400",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Full-featured mobile apps with offline support and push notifications. Work from anywhere.",
    badge: "Mobile First",
    color: "bg-orange-500/20 text-orange-400",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 bg-black">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.08) 0%, rgba(0, 0, 0, 1) 70%)",
          }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.3) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge
            variant="secondary"
            className="inline-flex items-center rounded-full px-3 py-1 text-sm mb-6 transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(139, 92, 246, 0.1)",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              color: "#e2e8f0",
              backdropFilter: "blur(8px)",
            }}
          >
            <Zap className="w-4 h-4 mr-2 text-violet-400" />
            Core Features
          </Badge>

          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span
              style={{
                background:
                  "linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(255,255,255,0.9) 50%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Built for modern
            </span>
            <span
              className="block mt-2"
              style={{
                background:
                  "linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #c084fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              team productivity
            </span>
          </h2>

          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            All the essential tools to organize tasks, collaborate with your
            team, and track progress in one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="group transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(139, 92, 246, 0.2)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 10px 30px rgba(139, 92, 246, 0.1)",
                borderRadius: "0.75rem",
              }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <Badge
                    variant="secondary"
                    className="text-xs"
                    style={{
                      background: "rgba(139, 92, 246, 0.1)",
                      border: "1px solid rgba(139, 92, 246, 0.2)",
                      color: "#cbd5e1",
                    }}
                  >
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-white group-hover:text-violet-300 transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-400 leading-relaxed">
                  {feature.description}
                </CardDescription>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-violet-400 text-sm font-medium inline-flex items-center">
                    Learn more <ArrowRight className="ml-1 w-4 h-4" />
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
