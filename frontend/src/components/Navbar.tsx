"use client";

import { Home, Info, Github } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 mx-auto mt-4 max-w-7xl glass rounded-2xl shadow-lg border border-white/20"
        >
            <div className="flex items-center gap-2">
                <div className="bg-primary p-2 rounded-lg">
                    <Home className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                    NM Estimatr
                </span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                <Link href="#predictor" className="hover:text-primary transition-colors">Predictor</Link>
                <Link href="#trends" className="hover:text-primary transition-colors">Trends</Link>
                <Link href="#insights" className="hover:text-primary transition-colors">Insights</Link>
            </div>

            <div className="flex items-center gap-4">
                <a
                    href="https://github.com/zaid6isthename-bit/real-estate"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 hover:bg-black/5 rounded-full transition-colors"
                >
                    <Github className="w-5 h-5" />
                </a>
                <button className="bg-primary text-white px-5 py-2 rounded-xl font-medium text-sm hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 shadow-md shadow-primary/20">
                    Get Started
                </button>
            </div>
        </motion.nav>
    );
}
