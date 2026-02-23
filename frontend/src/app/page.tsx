"use client";

import Navbar from "@/components/Navbar";
import PredictionForm from "@/components/PredictionForm";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary/30">
      <Navbar />

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/20">
              <Zap size={14} className="fill-current" /> Next-Gen AI Valuation
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
              Precision Pricing for <br />
              <span className="text-white">
                Navi Mumbai Real Estate
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Skip the guesswork and brokers. Our advanced machine learning model analyzes thousands of data points to give you the most accurate property estimates in seconds.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a href="#predictor" className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-xl">
                Start Predicting <ArrowRight size={20} />
              </a>
              <a href="#trends" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                View Trends
              </a>
            </div>
          </motion.div>
        </section>

        {/* Predictor Section */}
        <section id="predictor" className="mb-32">
          <PredictionForm />
        </section>

        {/* Features Section */}
        <section id="insights" className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "AI Powered Accuracy",
              desc: "Trained on latest 10,000+ real estate transactions to provide 95% reliable estimates.",
              icon: <Zap className="text-primary" />,
            },
            {
              title: "Verified Data",
              desc: "Our model accounts for location, amenities, area, and recent market shifts autonomously.",
              icon: <ShieldCheck className="text-primary" />,
            },
            {
              title: "Market Insights",
              desc: "Compare prices across different sectors of Navi Mumbai to make smart investment choices.",
              icon: <BarChart3 className="text-primary" />,
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Trends Section */}
        <section id="trends" className="mb-32 text-center p-12 glass rounded-3xl border border-white/10">
          <h2 className="text-4xl font-bold mb-6">Market Trends</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Real-time supply and demand analysis coming soon. Our next update will feature interactive price heatmaps across Navi Mumbai's major nodes.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-50 grayscale">
            {["Vashi", "Kharghar", "Nerul", "Airoli"].map(loc => (
              <div key={loc} className="p-6 border border-white/10 rounded-2xl bg-white/5">
                <p className="text-xs uppercase text-primary font-bold mb-2">{loc}</p>
                <p className="text-2xl font-bold">↑ 4.2%</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-800 text-center text-muted-foreground text-sm">
        <p>© 2026 Navi Mumbai Estimatr. Built for Google Developer Style Excellence.</p>
      </footer>
    </div>
  );
}
