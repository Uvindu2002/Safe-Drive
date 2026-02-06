export default function About() {
    return (
        <section id="about" className="py-20 bg-zinc-950">
            {/* Hero Banner */}
            <div
                className="h-48 md:h-64 flex items-center justify-center relative mb-12"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <h2 className="text-3xl md:text-5xl font-bold tracking-[0.3em] text-white">
                    About Us
                </h2>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-6">
                        <p className="text-gray-300 leading-relaxed">
                            At Drink & Drive Safe, we offer a smarter solution than a standard hire car. For
                            a clear hire price, you can hire a responsible driver through our premier Hire
                            car Sri Lanka service. We are committed to ensuring you enjoy your night out
                            while getting home safely in your own vehicle — with zero risk and 100%
                            peace of mind.
                        </p>

                        <p className="text-gray-300 leading-relaxed">
                            Whether you&apos;ve had a night at the bar, attended a party, or simply feel unfit to
                            drive, our trained drivers will arrive at your location to safely drive you home.
                            Available 24/7, our mission is simple: to save lives and protect your license.
                        </p>

                        <p className="text-gray-300 leading-relaxed">
                            Hire me as your personal driver. With a passion for road safety, we&apos;ve become
                            a trusted name for those who value responsibility and convenience. For a safe
                            ride home, use our hire contact number.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <div className="rounded-lg overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
                                alt="Professional chauffeur driver smiling"
                                className="w-full h-72 md:h-96 object-cover"
                            />
                        </div>
                        {/* Decorative element */}
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-500/20 rounded-lg -z-10"></div>
                        <div className="absolute -top-4 -left-4 w-16 h-16 bg-green-500/10 rounded-lg -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
