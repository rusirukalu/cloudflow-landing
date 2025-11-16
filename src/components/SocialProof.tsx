import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager",
    company: "TechCorp",
    avatar: "SC",
    rating: 5,
    quote:
      "Cut project delivery time by 60%. Our team finally has clarity on priorities and deadlines.",
    bgColor: "bg-blue-500",
  },
  {
    name: "Michael Rodriguez",
    role: "CEO",
    company: "InnovateX",
    avatar: "MR",
    rating: 5,
    quote:
      "Paid for itself in 3 weeks. Eliminated endless meetings and email chains overnight.",
    bgColor: "bg-green-500",
  },
  {
    name: "Emma Johnson",
    role: "Operations Director",
    company: "FlowTech",
    avatar: "EJ",
    rating: 5,
    quote:
      "No more missed deadlines or duplicate work. Everyone knows what they're doing and when.",
    bgColor: "bg-purple-500",
  },
  {
    name: "David Kim",
    role: "Startup Founder",
    company: "NextGen",
    avatar: "DK",
    rating: 5,
    quote:
      "Onboarded 45 new hires without chaos. Scales perfectly as we grow from 5 to 50 people.",
    bgColor: "bg-orange-500",
  },
];

const companyLogos = [
  { name: "Google", logo: "G", color: "bg-red-500" },
  { name: "Microsoft", logo: "M", color: "bg-blue-500" },
  { name: "Amazon", logo: "A", color: "bg-orange-500" },
  { name: "Apple", logo: "A", color: "bg-gray-800" },
  { name: "Meta", logo: "M", color: "bg-blue-600" },
  { name: "Netflix", logo: "N", color: "bg-red-600" },
];

export default function SocialProof() {
  return (
    <section id="testimonials" className="relative py-24 bg-black">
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
        {/* Company Logos */}
        <div className="text-center mb-20">
          <Badge
            variant="secondary"
            className="inline-flex items-center rounded-full px-3 py-1 text-sm mb-8 transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(139, 92, 246, 0.1)",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              color: "#e2e8f0",
              backdropFilter: "blur(8px)",
            }}
          >
            Trusted by 10,000+ Teams
          </Badge>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-center">
            {companyLogos.map((company, index) => (
              <div
                key={company.name}
                className="flex flex-col items-center group"
              >
                <div
                  className={`${company.color} w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-2xl mb-2 group-hover:scale-110 transition-transform`}
                  style={{
                    boxShadow: "0 10px 30px rgba(139, 92, 246, 0.1)",
                  }}
                >
                  {company.logo}
                </div>
                <span className="text-sm text-slate-400 font-medium">
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-16">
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
              Real results from real teams
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            See how teams like yours are saving time and shipping faster with
            CloudFlow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className="transition-all duration-300 hover:scale-105"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(139, 92, 246, 0.2)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 10px 30px rgba(139, 92, 246, 0.1)",
                borderRadius: "0.75rem",
              }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4">
                  <div
                    className={`${testimonial.bgColor} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg`}
                    style={{
                      boxShadow: "0 4px 15px rgba(139, 92, 246, 0.2)",
                    }}
                  >
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg text-white">
                      {testimonial.name}
                    </CardTitle>
                    <p className="text-slate-400 text-sm">
                      {testimonial.role} at {testimonial.company}
                    </p>
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-6 h-6 text-violet-400/40" />
                  <CardDescription className="text-slate-300 text-base leading-relaxed pl-4">
                    {testimonial.quote}
                  </CardDescription>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
