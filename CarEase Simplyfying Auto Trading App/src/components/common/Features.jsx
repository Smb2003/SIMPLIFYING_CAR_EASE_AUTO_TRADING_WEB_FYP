import React from "react";
import { Car, Bot, ShieldCheck, Timer } from "lucide-react";

const features = [
  {
    icon: <Car className="w-10 h-10 text-red-700" />,
    title: "Wide Car Listings",
    description: "Browse through a large collection of verified new and used cars with complete details.",
  },
  {
    icon: <Bot className="w-10 h-10 text-red-700" />,
    title: "AI Chatbot Support",
    description: "Get instant help with our 24/7 AI-powered chatbot that answers your car queries anytime.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-red-700" />,
    title: "Secure & Trusted",
    description: "All transactions are transparent and safe with verified sellers and buyers.",
  },
  {
    icon: <Timer className="w-10 h-10 text-red-700" />,
    title: "Fast & Easy Process",
    description: "Post your car or find your dream ride within minutes using our smooth platform.",
  },
];

const CarEaseFeatures = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-red-800 mb-6">
          Why Choose CarEase?
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          We simplify car trading with AI-driven support, secure transactions, and a wide range of options.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center hover:scale-105 transition duration-300"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarEaseFeatures;
