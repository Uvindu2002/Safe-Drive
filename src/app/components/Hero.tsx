"use client";

import { useState, useEffect } from "react";

export default function Hero() {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            title: "Drink & Drive Safe",
            description:
                "We provide a safe and reliable chauffeur service for individuals who have consumed alcohol and need a responsible driver to get them home in their own vehicle. Instead of taking a taxi or leaving your car behind, you can hire a professional driver in Sri Lanka through us to drive you home safely in your own car.",
            cta: "Book a Driver Now",
            ctaLink: "#booking",
            // Unsplash free image - car interior night driving
            image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
        },
        {
            title: "Professional Drivers",
            description:
                "Our team consists of carefully screened, trained, and insured professional drivers. Each driver undergoes thorough background checks and training to ensure your complete safety. Whether it's a late-night party, corporate event, or casual dinner, our drivers are ready to get you home safely.",
            cta: "Meet Our Team",
            ctaLink: "#about",
            // Unsplash free image - professional driver
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80",
        },
        {
            title: "24/7 Availability",
            description:
                "No matter the hour, we're here for you. Our chauffeur service operates around the clock, 365 days a year. Whether you need a ride at midnight after a party or early morning after an event, simply call us and we'll dispatch a driver to your location within minutes.",
            cta: "Call Now",
            ctaLink: "tel:+94766556695",
            // Unsplash free image - night city driving
            image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=800&q=80",
        },
    ];

    // Auto-rotate tabs every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveTab((prev) => (prev + 1) % tabs.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [tabs.length]);

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center pt-24 md:pt-32 relative overflow-hidden"
        >
            {/* Background Images for each tab */}
            {tabs.map((tab, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${activeTab === index ? "opacity-100" : "opacity-0"
                        }`}
                    style={{
                        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.85)), url("${tab.image}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                    }}
                />
            ))}

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                {/* Tab Content with Animation */}
                <div className="relative min-h-[400px] flex flex-col justify-center">
                    {tabs.map((tab, index) => (
                        <div
                            key={index}
                            className={`transition-all duration-500 ${activeTab === index
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
                                }`}
                        >
                            {/* Main Heading */}
                            <h1
                                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
                                style={{ fontStyle: "italic" }}
                            >
                                <span className="gradient-text">{tab.title}</span>
                            </h1>

                            {/* Description */}
                            <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
                                {tab.description}
                            </p>

                            {/* CTA Button */}
                            <div>
                                <a href={tab.ctaLink} className="btn-primary text-lg px-8 py-4 inline-block">
                                    {tab.cta}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tab Indicators */}
                <div className="flex justify-center gap-3 mt-12">
                    {tabs.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTab(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${activeTab === index
                                    ? "bg-green-500 w-8"
                                    : "bg-zinc-600 hover:bg-zinc-500"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
