"use client";

import { useEffect, useState, useRef } from "react";

interface CounterProps {
    end: number;
    duration?: number;
    suffix?: string;
    prefix?: string;
}

function AnimatedCounter({ end, duration = 2000, suffix = "", prefix = "" }: CounterProps) {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    let startTime: number;
                    const startValue = 0;

                    const animate = (currentTime: number) => {
                        if (!startTime) startTime = currentTime;
                        const progress = Math.min((currentTime - startTime) / duration, 1);

                        // Easing function for smooth animation
                        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                        const currentValue = Math.floor(easeOutQuart * (end - startValue) + startValue);

                        setCount(currentValue);

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        }
                    };

                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.3 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [end, duration, hasAnimated]);

    // Format number with commas
    const formattedCount = count.toLocaleString();

    return (
        <div ref={ref} className="text-5xl md:text-6xl font-bold text-green-500">
            {prefix}{formattedCount}{suffix}
        </div>
    );
}

export default function Stats() {
    const leftStats = [
        { end: 3000, suffix: " +", label: "Arrests for Drink Driving (Annually)" },
        { end: 1500, suffix: " +", label: "Drink-Driving Related Accidents (Annually)" },
        { end: 15, suffix: " +", label: "Deaths from Drink-Driving (Annually)" },
    ];

    const rightStats = [
        { end: 5, suffix: "", label: "Years Max. Suspension Of License" },
        { end: 50000, suffix: " +", label: "Maximum Fine (LKR)" },
        { end: 6, suffix: "", label: "Months at Least On The Avg. Length Of Court Case" },
    ];

    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background with overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-fixed"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), 
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 600'%3E%3Crect fill='%23222' width='1200' height='600'/%3E%3C/svg%3E")`,
                }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-12">
                    {/* Left Column - Traffic Police Stats */}
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-10">
                            Traffic Police Stats (2024)
                        </h3>
                        <div className="space-y-10">
                            {leftStats.map((stat, index) => (
                                <div key={index}>
                                    <AnimatedCounter end={stat.end} suffix={stat.suffix} duration={2000 + index * 300} />
                                    <p className="text-gray-300 mt-2">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column - Punishments */}
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-10">
                            Punishments by Traffic Police (2024)
                        </h3>
                        <div className="space-y-10">
                            {rightStats.map((stat, index) => (
                                <div key={index}>
                                    <AnimatedCounter end={stat.end} suffix={stat.suffix} duration={2000 + index * 300} />
                                    <p className="text-gray-300 mt-2">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
