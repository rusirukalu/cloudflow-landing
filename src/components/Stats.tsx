"use client";

import { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { TrendingUp } from "lucide-react";

const stats = [
  { label: "Projects Completed", value: 1247, suffix: "+" },
  { label: "Hours Saved Daily", value: 12500, suffix: "h" },
  { label: "Team Efficiency", value: 98, suffix: "%" },
  { label: "Customer Satisfaction", value: 4.9, suffix: "/5" },
];

export default function Stats() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return (
    <section className="relative py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge
            variant="secondary"
            className="inline-flex items-center rounded-full px-3 py-1 text-sm mb-4 transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(139, 92, 246, 0.1)",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              color: "#e2e8f0",
              backdropFilter: "blur(8px)",
            }}
          >
            <TrendingUp className="w-4 h-4 mr-2 text-violet-400" />
            Real Results
          </Badge>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white mb-4"
            style={{
              background:
                "linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(255,255,255,0.9) 50%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Trusted by teams worldwide
          </h2>
          <p className="text-lg text-slate-400">
            Join thousands of companies already boosting their productivity
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <Card
              key={stat.label}
              className="p-6 text-center transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(139, 92, 246, 0.2)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 10px 30px rgba(139, 92, 246, 0.1)",
                borderRadius: "0.75rem",
              }}
            >
              <CardContent className="p-0">
                <div
                  className="text-4xl font-bold mb-2 inline-block"
                  style={{
                    background:
                      "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {stat.value.toLocaleString()}
                  {stat.suffix}
                </div>
                <div className="text-slate-300 font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
