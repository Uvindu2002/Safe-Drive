export default function Reviews() {
    const reviews = [
        {
            name: "chamika msi",
            time: "3 months ago",
            rating: 5,
            comment: "Before this service I always worried about leaving my car after drinking. දැන් tension එකක් නැතුව – driver always on time, very...",
            verified: true,
            color: "from-purple-500 to-pink-500",
        },
        {
            name: "akith nimpura",
            time: "4 months ago",
            rating: 5,
            comment: "Highly recommended",
            verified: true,
            color: "from-green-500 to-teal-500",
        },
        {
            name: "Rashmika Rupasinghe",
            time: "4 months ago",
            rating: 5,
            comment: "So good",
            verified: true,
            color: "from-red-500 to-orange-500",
        },
        {
            name: "Randika Karanayaka",
            time: "5 months ago",
            rating: 5,
            comment: "Excellent service, very professional drivers",
            verified: true,
            color: "from-blue-500 to-purple-500",
        },
        {
            name: "Hirusha Pinibindu",
            time: "5 months ago",
            rating: 5,
            comment: "Great experience, will use again",
            verified: true,
            color: "from-amber-500 to-orange-500",
        },
        {
            name: "Imesha Dewmin",
            time: "6 months ago",
            rating: 5,
            comment: "Safe and reliable service",
            verified: true,
            color: "from-cyan-500 to-blue-500",
        },
    ];

    const renderStars = (rating: number) => {
        return [...Array(5)].map((_, index) => (
            <svg
                key={index}
                className={`w-4 h-4 ${index < rating ? "text-amber-400" : "text-gray-600"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
            >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ));
    };

    return (
        <section id="reviews" className="relative bg-zinc-950">
            {/* Google Rating Header */}
            <div className="py-12 text-center">
                <div className="flex items-center justify-center gap-2 flex-wrap">
                    <span className="text-white font-semibold">EXCELLENT</span>
                    <div className="flex">{renderStars(5)}</div>
                    <span className="text-gray-400">22 reviews</span>
                    <span className="text-2xl font-bold">
                        <span className="text-blue-500">G</span>
                        <span className="text-red-500">o</span>
                        <span className="text-yellow-500">o</span>
                        <span className="text-blue-500">g</span>
                        <span className="text-green-500">l</span>
                        <span className="text-red-500">e</span>
                    </span>
                </div>
            </div>

            {/* Reviews Grid */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-white font-bold text-sm`}>
                                        {review.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white text-sm">{review.name}</h4>
                                        <p className="text-gray-500 text-xs">{review.time}</p>
                                    </div>
                                </div>
                                <svg className="w-6 h-6" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                </svg>
                            </div>

                            <div className="flex items-center gap-1 mb-2">
                                {renderStars(review.rating)}
                                {review.verified && (
                                    <svg className="w-4 h-4 text-blue-500 ml-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                )}
                            </div>

                            <p className="text-gray-300 text-sm">{review.comment}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
