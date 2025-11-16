"use client";

import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { ArrowRight, Play, Zap, ChevronRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="relative w-full overflow-hidden bg-black">
      {/* Background gradient */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 1) 100%)",
          }}
        />
        <div
          className="absolute left-1/2 top-0 -z-10 h-[800px] w-[800px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background: "rgba(139, 92, 246, 0.08)",
          }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.3) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="container relative z-10 mx-auto px-4 py-24 sm:px-6 lg:px-8 lg:py-32 mt-16">
        <div className="mx-auto max-w-5xl">
          {/* Badge */}
          <div className="mx-auto mb-8 flex justify-center">
            <Badge
              variant="secondary"
              className="rounded-full group cursor-pointer transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(139, 92, 246, 0.1)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                color: "#e2e8f0",
                backdropFilter: "blur(8px)",
              }}
            >
              <Sparkles className="w-3 h-3 mr-2 text-violet-400" />
              <span className="text-violet-300 font-medium">New</span>
              <span className="mx-2 text-slate-400">•</span>
              <span>Real-time AI insights</span>
              <ChevronRight className="ml-2 h-3 w-3 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </Badge>
          </div>

          {/* Heading */}
          <h1
            className="text-center text-5xl tracking-tight sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6"
            style={{
              background:
                "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(255, 255, 255, 0.9) 35%, rgba(255, 255, 255, 0.6) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            CloudFlow
            <br />
            <span
              className="block"
              style={{
                background:
                  "linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #c084fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Productivity Suite
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-2xl text-center text-xl text-slate-300 leading-relaxed">
            AI-powered workspace that streamlines team collaboration and
            automates routine tasks.
            <span className="block mt-2 font-semibold text-violet-300">
              Save 4+ hours daily with intelligent automation.
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="group relative overflow-hidden rounded-full px-8 py-6 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                boxShadow: "0 25px 50px rgba(139, 92, 246, 0.4)",
              }}
            >
              <span className="relative z-10 flex items-center">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <span
                className="absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(135deg, #a855f7 0%, #8b5cf6 100%)",
                }}
              />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="group flex items-center gap-2 rounded-full px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{
                border: "1px solid rgba(139, 92, 246, 0.3)",
                background: "rgba(0, 0, 0, 0.5)",
                backdropFilter: "blur(8px)",
                color: "#e2e8f0",
              }}
            >
              <Play className="h-5 w-5 text-violet-400" />
              Watch Demo
            </Button>
          </div>

          {/* Feature Preview */}
          <div className="relative mx-auto mt-20 max-w-4xl">
            <Card
              className="overflow-hidden transition-all duration-500 hover:scale-[1.02]"
              style={{
                border: "1px solid rgba(139, 92, 246, 0.2)",
                background: "rgba(17, 24, 39, 0.8)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 25px 50px rgba(139, 92, 246, 0.15)",
              }}
            >
              {/* Browser Header */}
              <div
                className="flex h-12 items-center border-b px-6"
                style={{
                  borderBottom: "1px solid rgba(139, 92, 246, 0.2)",
                  background: "rgba(31, 41, 55, 0.8)",
                }}
              >
                <div className="flex space-x-2">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                  <div className="h-3 w-3 rounded-full bg-green-500"></div>
                </div>
                <Badge
                  variant="secondary"
                  className="mx-auto text-xs"
                  style={{
                    background: "rgba(139, 92, 246, 0.1)",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                    color: "#cbd5e1",
                  }}
                >
                  https://cloudflow.productivity.com
                </Badge>
              </div>

              <CardContent className="p-8">
                <Card
                  className="p-8 text-center transition-all duration-300 hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(17, 24, 39, 0.8) 100%)",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                  }}
                >
                  <div className="mb-6">
                    <div
                      className="mx-auto h-16 w-16 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        background:
                          "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                      }}
                    >
                      <Zap className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    Smart Analytics Dashboard
                  </h3>
                  <p className="text-slate-300 text-lg max-w-md mx-auto">
                    Track team performance, identify bottlenecks, and optimize
                    workflows with AI-driven insights.
                  </p>
                </Card>
              </CardContent>
            </Card>

            {/* Floating elements */}
            <Card
              className="absolute -right-6 -top-6 h-12 w-12 p-3 shadow-2xl transition-all duration-300 hover:scale-110"
              style={{
                border: "1px solid rgba(139, 92, 246, 0.3)",
                background: "rgba(17, 24, 39, 0.9)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                className="h-full w-full rounded-md"
                style={{
                  background:
                    "linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)",
                  opacity: 0.8,
                }}
              />
            </Card>

            <Card
              className="absolute -bottom-4 -left-4 h-8 w-8 shadow-2xl transition-all duration-300 hover:scale-110"
              style={{
                border: "1px solid rgba(139, 92, 246, 0.3)",
                background: "rgba(17, 24, 39, 0.9)",
                backdropFilter: "blur(12px)",
              }}
            />

            <Card
              className="absolute -bottom-6 right-12 h-10 w-10 p-2 shadow-2xl transition-all duration-300 hover:scale-110"
              style={{
                border: "1px solid rgba(139, 92, 246, 0.3)",
                background: "rgba(17, 24, 39, 0.9)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div
                className="h-full w-full rounded-md"
                style={{
                  background:
                    "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
                  opacity: 0.8,
                }}
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
