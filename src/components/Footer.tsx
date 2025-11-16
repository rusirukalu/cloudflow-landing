import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-black">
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3
              className="text-3xl font-bold mb-4"
              style={{
                background:
                  "linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #c084fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              CloudFlow
            </h3>
            <p className="text-slate-300 mb-6 max-w-md">
              Professional React landing pages that convert. Built by Rusiru
              Salwathura, Software Engineering student passionate about creating
              exceptional digital experiences.
            </p>
            <div className="flex space-x-4">
              <Button
                variant="outline"
                size="icon"
                className="transition-all duration-300 hover:scale-110"
                style={{
                  border: "1px solid rgba(139, 92, 246, 0.3)",
                  background: "rgba(139, 92, 246, 0.1)",
                  backdropFilter: "blur(8px)",
                  color: "#e2e8f0",
                }}
              >
                <Github className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="transition-all duration-300 hover:scale-110"
                style={{
                  border: "1px solid rgba(139, 92, 246, 0.3)",
                  background: "rgba(139, 92, 246, 0.1)",
                  backdropFilter: "blur(8px)",
                  color: "#e2e8f0",
                }}
              >
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="transition-all duration-300 hover:scale-110"
                style={{
                  border: "1px solid rgba(139, 92, 246, 0.3)",
                  background: "rgba(139, 92, 246, 0.1)",
                  backdropFilter: "blur(8px)",
                  color: "#e2e8f0",
                }}
              >
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a href="#" className="hover:text-violet-300 transition-colors">
                  React Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-300 transition-colors">
                  Next.js Applications
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-300 transition-colors">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-violet-300 transition-colors">
                  Landing Pages
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Contact</h4>
            <div className="space-y-3 text-slate-300">
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-violet-400" />
                <span className="text-sm">hello@cloudflow.dev</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-violet-400" />
                <span className="text-sm">+94 77 123 4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-violet-400" />
                <span className="text-sm">Galle, Sri Lanka</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-12 pt-8 text-center"
          style={{
            borderTop: "1px solid rgba(139, 92, 246, 0.2)",
          }}
        >
          <p className="text-slate-400 text-sm">
            © 2025 CloudFlow. Designed & Built by Rusiru Salwathura. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
