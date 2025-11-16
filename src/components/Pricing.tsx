import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Check, Star, Zap, Crown } from "lucide-react";

const pricingPlans = [
  {
    name: "STARTER",
    subtitle: "Perfect for individuals",
    price: "$85",
    originalPrice: "$120",
    period: "one-time",
    description: "Everything you need to get started",
    icon: Zap,
    features: [
      "Modern React/Next.js landing page",
      "Fully responsive design",
      "3 rounds of revisions",
      "Basic content upload",
      "Speed optimization",
      "Mobile-first approach",
      "5-day delivery",
    ],
    buttonText: "Get Started",
    buttonVariant: "outline" as const,
    popular: false,
  },
  {
    name: "STANDARD",
    subtitle: "Most popular choice",
    price: "$150",
    originalPrice: "$200",
    period: "one-time",
    description: "Advanced features for growing businesses",
    icon: Star,
    features: [
      "Everything in STARTER",
      "Advanced UI/UX animations",
      "Payment integration (Stripe/PayPal)",
      "Contact forms with validation",
      "5 rounds of revisions",
      "SEO optimization",
      "7-day delivery",
    ],
    buttonText: "Choose Standard",
    buttonVariant: "default" as const,
    popular: true,
  },
  {
    name: "PREMIUM",
    subtitle: "For serious businesses",
    price: "$250",
    originalPrice: "$350",
    period: "one-time",
    description: "Complete solution with premium features",
    icon: Crown,
    features: [
      "Everything in STANDARD",
      "Complex animations & interactions",
      "CMS integration",
      "Advanced analytics setup",
      "Unlimited revisions",
      "Hosting & deployment setup",
      "Priority support",
      "10-day delivery",
    ],
    buttonText: "Go Premium",
    buttonVariant: "default" as const,
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 bg-black">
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
            <Crown className="w-4 h-4 mr-2 text-violet-400" />
            Simple, Transparent Pricing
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
              Choose your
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
              perfect plan
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Professional React landing pages at competitive prices. No hidden
            fees, no recurring charges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative transition-all duration-300 hover:scale-105 ${
                plan.popular ? "scale-105" : ""
              }`}
              style={{
                background: plan.popular
                  ? "rgba(139, 92, 246, 0.1)"
                  : "rgba(255, 255, 255, 0.05)",
                border: plan.popular
                  ? "2px solid rgba(139, 92, 246, 0.4)"
                  : "1px solid rgba(139, 92, 246, 0.2)",
                backdropFilter: "blur(8px)",
                boxShadow: plan.popular
                  ? "0 25px 50px rgba(139, 92, 246, 0.2)"
                  : "0 10px 30px rgba(139, 92, 246, 0.1)",
                borderRadius: "0.75rem",
              }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge
                    className="text-white px-4 py-1"
                    style={{
                      background:
                        "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
                    }}
                  >
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-4">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 mx-auto`}
                  style={{
                    background: plan.popular
                      ? "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)"
                      : "rgba(139, 92, 246, 0.2)",
                  }}
                >
                  <plan.icon
                    className={`w-8 h-8 ${
                      plan.popular ? "text-white" : "text-violet-400"
                    }`}
                  />
                </div>

                <CardTitle className="text-2xl font-bold text-white">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-slate-400 mb-4">
                  {plan.subtitle}
                </CardDescription>

                <div className="mb-2">
                  <span className="text-5xl font-bold text-white">
                    {plan.price}
                  </span>
                  <span className="text-slate-400 ml-2">/{plan.period}</span>
                </div>

                <div className="text-sm text-slate-500">
                  <span className="line-through">{plan.originalPrice}</span>
                  <span className="ml-2 text-green-400 font-semibold">
                    Save{" "}
                    {Math.round(
                      (1 -
                        parseInt(plan.price.slice(1)) /
                          parseInt(plan.originalPrice.slice(1))) *
                        100
                    )}
                    %
                  </span>
                </div>

                <p className="text-slate-400 text-sm mt-2">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="pt-6">
                <Button
                  className={`w-full font-semibold transition-all duration-300 ${
                    plan.popular
                      ? "text-white hover:scale-105"
                      : "text-slate-300 hover:text-white hover:scale-105"
                  }`}
                  variant={plan.buttonVariant}
                  size="lg"
                  style={{
                    background: plan.popular
                      ? "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)"
                      : "rgba(139, 92, 246, 0.1)",
                    border: plan.popular
                      ? "none"
                      : "1px solid rgba(139, 92, 246, 0.3)",
                  }}
                >
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-slate-400 mb-6">
            Need something custom? Let&#39;s talk about your specific
            requirements.
          </p>
          <Button
            variant="outline"
            size="lg"
            className="font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: "rgba(139, 92, 246, 0.1)",
              border: "1px solid rgba(139, 92, 246, 0.3)",
              color: "#e2e8f0",
              backdropFilter: "blur(8px)",
            }}
          >
            Contact for Custom Quote
          </Button>
        </div>
      </div>
    </section>
  );
}
