import { Button } from "./ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative py-24 bg-black overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, rgba(0, 0, 0, 1) 70%)",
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

      {/* Dot pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23a855f7' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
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
            Ready to transform your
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
            digital presence?
          </span>
        </h2>

        <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
          Join thousands of businesses who&#39;ve already boosted their
          conversions with professional React landing pages.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            size="lg"
            className="group relative overflow-hidden rounded-full px-8 py-6 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
              boxShadow: "0 25px 50px rgba(139, 92, 246, 0.4)",
            }}
          >
            <span className="relative z-10 flex items-center">
              Start Your Project Today
              <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span
              className="absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: "linear-gradient(135deg, #a855f7 0%, #8b5cf6 100%)",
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
            View Portfolio
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center text-slate-200">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            <span>5+ years experience</span>
          </div>
          <div className="flex items-center justify-center text-slate-200">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            <span>100% satisfaction guarantee</span>
          </div>
          <div className="flex items-center justify-center text-slate-200">
            <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
            <span>Fast delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
