export default function WhyChooseUs() {
    const features = [
        {
            icon: (
                <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="32" cy="24" r="10" />
                    <path d="M32 34 v6 M26 40 h12" />
                    <circle cx="32" cy="32" r="24" />
                    <path d="M52 20 l4 -4" />
                    <circle cx="56" cy="16" r="3" fill="currentColor" />
                </svg>
            ),
            title: "Professional & Verified Drivers",
            description:
                "Our chauffeurs are carefully screened, trained, and insured — the best choice when you hire a driver in Sri Lanka for a safe and reliable experience.",
        },
        {
            icon: (
                <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 44 L32 32 L44 44" />
                    <path d="M32 32 L32 20" />
                    <rect x="24" y="16" width="16" height="12" rx="2" />
                    <circle cx="44" cy="36" r="4" fill="currentColor" />
                </svg>
            ),
            title: "Fast & Easy Booking",
            description:
                "Call us, book online, or use our app to hire a driver instantly and get home safely.",
        },
        {
            icon: (
                <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="32" cy="32" r="24" />
                    <path d="M32 16 v16 l10 10" />
                    <text x="44" y="20" fontSize="12" fill="currentColor">24</text>
                    <text x="46" y="28" fontSize="8" fill="currentColor">h</text>
                </svg>
            ),
            title: "24/7 Service",
            description:
                "Whether it's a night out, a corporate event, or a wedding, you can hire a professional driver anytime — we're available 24/7 to ensure you get home safely and responsibly.",
        },
        {
            icon: (
                <svg className="w-16 h-16" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="12" y="20" width="28" height="16" rx="2" />
                    <path d="M16 28 h20" />
                    <path d="M16 32 h12" />
                    <path d="M44 28 l8 8" />
                    <circle cx="52" cy="40" r="4" />
                </svg>
            ),
            title: "Reasonable Fare",
            description:
                "We believe safety shouldn't come at a high cost. Our hire prices are reasonable, ensuring you get home safely, comfortably, and affordably.",
        },
    ];

    return (
        <section className="py-20 bg-zinc-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="section-title text-4xl">
                        <em>Why Choose Us?</em>
                    </h2>
                </div>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="text-center group"
                        >
                            <div className="text-white mb-6 flex justify-center group-hover:text-green-500 transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-green-500 mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
