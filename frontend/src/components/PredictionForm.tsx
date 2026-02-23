"use client";

import { useState, useEffect } from "react";
import { Search, Loader2, IndianRupee, MapPin, Maximize2, Bed, Bath } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function PredictionForm() {
    const [locations, setLocations] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        location: "",
        area: "1000",
        bhk: "2",
        bathrooms: "2",
    });
    const [loading, setLoading] = useState(false);
    const [prediction, setPrediction] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchLocations() {
            try {
                const res = await fetch(`${API_BASE_URL}/locations`);
                const data = await res.json();
                setLocations(data.locations);
                if (data.locations.length > 0) {
                    setFormData(prev => ({ ...prev, location: data.locations[0] }));
                }
            } catch (err) {
                console.error("Failed to fetch locations", err);
                setError("Could not connect to the backend server.");
            }
        }
        fetchLocations();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.area || !formData.bhk || !formData.bathrooms) {
            setError("Please fill in all property details.");
            return;
        }

        setLoading(true);
        setPrediction(null);
        setError(null);

        try {
            const payload = {
                ...formData,
                area: parseFloat(formData.area),
                bhk: parseInt(formData.bhk),
                bathrooms: parseInt(formData.bathrooms),
            };

            const res = await fetch(`${API_BASE_URL}/predict`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.detail || "Prediction failed");
            }

            const data = await res.json();
            setPrediction(data.predicted_price);
        } catch (err: any) {
            setError(err.message || "Failed to get prediction. Ensure backend is running.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-8 rounded-3xl shadow-2xl border border-white/20 relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <IndianRupee size={120} />
                </div>

                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-2">House Price Estimator</h2>
                    <p className="text-muted-foreground mb-8">Enter the details of the property to get a machine-learning based valuation.</p>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 col-span-1 md:col-span-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <MapPin size={16} className="text-primary" /> Location
                            </label>
                            <div className="relative">
                                <select
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    className="w-full bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary appearance-none transition-all"
                                >
                                    {locations.map((loc) => (
                                        <option key={loc} value={loc} className="dark:bg-slate-950">{loc}</option>
                                    ))}
                                    {locations.length === 0 && <option value="">Loading locations...</option>}
                                </select>
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
                                    <Search size={18} />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Maximize2 size={16} className="text-primary" /> Area (Sq.Ft.)
                            </label>
                            <input
                                type="number"
                                value={formData.area}
                                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                className="w-full bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                placeholder="e.g. 1000"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Bed size={16} className="text-primary" /> BHK
                            </label>
                            <input
                                type="number"
                                value={formData.bhk}
                                onChange={(e) => setFormData({ ...formData, bhk: e.target.value })}
                                className="w-full bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                min="1"
                                max="10"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold flex items-center gap-2">
                                <Bath size={16} className="text-primary" /> Bathrooms
                            </label>
                            <input
                                type="number"
                                value={formData.bathrooms}
                                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                                className="w-full bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                min="1"
                                max="10"
                            />
                        </div>

                        <div className="md:col-span-2 pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : <IndianRupee size={20} />}
                                {loading ? "Calculating Value..." : "Estimate Price"}
                            </button>
                        </div>
                    </form>
                </div>
            </motion.div>

            <AnimatePresence>
                {prediction !== null && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="bg-primary/10 border-2 border-primary/20 p-8 rounded-3xl text-center relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent animate-pulse" />
                        <div className="relative z-10">
                            <p className="text-primary font-bold uppercase tracking-widest text-xs mb-2">Estimated Market Value</p>
                            <h3 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white mb-4">
                                ₹{prediction >= 100 ? (prediction / 100).toFixed(2) + " Cr" : prediction + " L"}
                            </h3>
                            <p className="text-muted-foreground flex items-center justify-center gap-2">
                                <MapPin size={14} /> Based on trends in {formData.location}
                            </p>
                        </div>
                    </motion.div>
                )}

                {error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 p-4 rounded-xl text-red-600 dark:text-red-400 text-sm text-center"
                    >
                        {error}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
