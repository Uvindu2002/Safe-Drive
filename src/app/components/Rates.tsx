export default function Rates() {
    return (
        <section id="rates" className="relative">
            {/* Hero Banner */}
            <div
                className="h-48 md:h-64 flex items-center justify-center relative"
                style={{
                    background: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
          linear-gradient(to right, #111, #222)`,
                }}
            >
                <h2 className="text-3xl md:text-5xl font-bold tracking-[0.3em] text-white italic">
                    Our Rates
                </h2>
            </div>

            {/* Rates Content */}
            <div className="bg-gradient-to-b from-zinc-900 to-green-900/30 py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-10 italic">
                        Distance-Based Hire Price
                    </h3>

                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <span className="text-green-500 mt-1">•</span>
                            <p className="text-gray-300">
                                Within the first 10km <span className="text-white font-semibold">Rs. 2400/-</span>
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <span className="text-green-500 mt-1">•</span>
                            <p className="text-gray-300">
                                Additionally, <span className="text-white font-semibold">Rs. 100</span> will be charged for each additional 1km.
                            </p>
                        </div>

                        <div className="flex items-start gap-3">
                            <span className="text-green-500 mt-1">•</span>
                            <p className="text-gray-300">
                                Charge for Extra Waiting Time – The first 15 minutes are free and from the next minute onwards,
                                <span className="text-white font-semibold"> Rs.400</span> will be charged for every 15 minutes.
                            </p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="text-center mt-12">
                        <a
                            href="#booking"
                            className="btn-primary inline-block"
                        >
                            Book Now
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
