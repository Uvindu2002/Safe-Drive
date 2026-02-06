"use client";

import { useState } from "react";

export default function BookingForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        startLocation: "",
        endLocation: "",
        appointmentDate: "",
        time: "",
        vehicleName: "",
        phoneNumber: "",
        message: "",
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Booking submitted:", formData);
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
                firstName: "",
                lastName: "",
                startLocation: "",
                endLocation: "",
                appointmentDate: "",
                time: "",
                vehicleName: "",
                phoneNumber: "",
                message: "",
            });
        }, 3000);
    };

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <section id="booking" className="py-20 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 tracking-wider">
                            <span className="text-green-500">M A K E</span>{" "}
                            <span className="text-amber-500">A N</span>
                            <br />
                            <span className="text-green-500">A P P O I N T M E N T</span>
                        </h2>

                        <div className="mb-6">
                            <h3 className="text-white font-semibold mb-2">
                                Need a Driver After a Night Out?
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                We&apos;re here to make sure you and your vehicle get home safely. Whether it&apos;s a
                                party, dinner, or night out with friends, simply hire a trusted chauffeur in Sri
                                Lanka to drive your car — so you can enjoy the night without worrying about
                                the ride home.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-white font-semibold mb-2">
                                Safe. Reliable. Hassle-Free.
                            </h3>
                            <p className="text-gray-400">
                                Contact us today and relax while we do the driving.
                            </p>
                        </div>
                    </div>

                    {/* Right - Contact Details Only */}
                    <div className="bg-zinc-900/50 rounded-lg p-8 border border-zinc-800">
                        <h3 className="text-2xl font-bold text-white mb-8">Get In Touch</h3>

                        <div className="space-y-6">
                            {/* Email */}
                            <div>
                                <p className="text-gray-400 mb-1">Email:</p>
                                <a
                                    href="mailto:info@drinkanddrivesafe.lk"
                                    className="text-white text-lg hover:text-green-500 transition-colors"
                                >
                                    info@drinkanddrivesafe.lk
                                </a>
                            </div>

                            {/* Phone */}
                            <div>
                                <p className="text-gray-400 mb-1">Phone:</p>
                                <a
                                    href="tel:+94766556695"
                                    className="text-white text-lg hover:text-green-500 transition-colors"
                                >
                                    076 655 66 95
                                </a>
                            </div>

                            {/* WhatsApp Button */}
                            <div className="pt-4">
                                <a
                                    href="https://wa.me/94766556695"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-whatsapp inline-flex items-center gap-2 px-6 py-3"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    Chat on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
