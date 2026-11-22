"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ScrollAnimate from "./scroll-animate";

export default function CertificatesPremiumSlider() {
    const [selectedCert, setSelectedCert] = useState(null);

    const certificatesData = [
        {
            id: 1,
            title: "Full Stack Development (MERN)",
            issuer: "DigiSkills",
            date: "2026",
            image: "/Mern Certificate digi skill-1.webp",
        },
        {
            id: 2,
            title: "Shopify Development & Dropshipping",
            issuer: "DigiSkills",
            date: "2026",
            image: "/Shoipfy certificate digiskills-1.webp",
        },
        {
            id: 3,
            title: "Diploma of Software Engineering",
            issuer: "Aptech",
            date: "2025",
            image: "/aptech certificate.webp",
        },
        {
            id: 4,
            title: "Internship Completion Certificate",
            issuer: "Aykays",
            date: "2025",
            image: "/Aykays certificate.webp",
        },
    ];

    return (
        <section
            className="py-24 bg-[var(--primary-bg)] transition-colors duration-300"
            id="certificates"
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <ScrollAnimate direction="down" duration={0.6}>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-2">
                            LEARNING & MILESTONES
                        </p>
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--primary-text)] tracking-tight">
                            Verified <span className="text-[var(--accent)]">Certificates</span>
                        </h2>
                    </ScrollAnimate>
                </div>

                {/* Swiper Slider Container */}
                <div className="w-full relative certificate-slider">
                    <ScrollAnimate direction="up" duration={0.6}>
                        <Swiper
                            modules={[Navigation, Pagination, Autoplay]}
                            spaceBetween={30}
                            slidesPerView={1}
                            grabCursor={true}
                            loop={certificatesData.length > 2}
                            autoplay={{
                                delay: 3500,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            pagination={{
                                clickable: true,
                                dynamicBullets: true,
                            }}
                            navigation={{
                                nextEl: ".cert-next",
                                prevEl: ".cert-prev",
                            }}
                            breakpoints={{
                                768: { slidesPerView: 2, spaceBetween: 24 },
                                1024: { slidesPerView: 2, spaceBetween: 30 },
                            }}
                            className="mySwiper !pb-16"
                        >
                            {certificatesData.map((cert) => (
                                <SwiperSlide key={cert.id} className="!h-auto flex pt-3">
                                    <div
                                        role="button"
                                        tabIndex={0}
                                        onClick={() => setSelectedCert(cert)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault();
                                                setSelectedCert(cert);
                                            }
                                        }}
                                        aria-label={`View ${cert.title} certificate`}
                                        className="certificate-card w-full h-[410px] sm:h-[450px] lg:h-[480px] bg-[var(--section-bg)] border border-[var(--card-border)] rounded-2xl overflow-hidden flex flex-col cursor-pointer select-none group focus:outline-none focus-visible:border-[var(--accent)]"
                                    >
                                        {/* ~80% Image Area */}
                                        <div className="relative flex-[4] min-h-0 w-full overflow-hidden bg-zinc-900/40 border-b border-[var(--border-color,rgba(0,0,0,0.06))]">
                                            <Image
                                                src={cert.image}
                                                alt={`${cert.title} - ${cert.issuer}`}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 50vw"
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>

                                        {/* ~20% Compact Content Area */}
                                        <div className="flex-[1] min-h-[78px] px-5 py-3.5 flex items-center justify-between gap-3 bg-[var(--section-bg)]">
                                            <div className="min-w-0">
                                                <span className="text-[10px] font-bold uppercase text-[var(--primary-text)] group-hover:text-[var(--accent)] tracking-wider  block truncate">
                                                    {cert.issuer}
                                                </span>
                                                <h3 className="text-sm sm:text-base font-bold text-[var(--primary-text)] group-hover:text-[var(--accent)] transition-colors duration-200 truncate">
                                                    {cert.title}
                                                </h3>
                                            </div>

                                            <span className="text-xs font-medium text-[var(--secondary-text)] shrink-0">
                                                {cert.date}
                                            </span>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-center gap-2 mt-4">
                            <button
                                type="button"
                                aria-label="Previous certificate"
                                className="cert-prev w-10 h-10 rounded-full flex items-center justify-center bg-[var(--section-bg)] border border-[var(--card-border)] text-[var(--primary-text)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-200 cursor-pointer select-none"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2.5}
                                    stroke="currentColor"
                                    className="w-5 h-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M15.75 19.5L8.25 12l7.5-7.5"
                                    />
                                </svg>
                            </button>
                            <button
                                type="button"
                                aria-label="Next certificate"
                                className="cert-next w-10 h-10 rounded-full flex items-center justify-center bg-[var(--section-bg)] border border-[var(--card-border)] text-[var(--primary-text)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-all duration-200 cursor-pointer select-none"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth={2.5}
                                    stroke="currentColor"
                                    className="w-5 h-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M8.25 4.5l7.5 7.5-7.5 7.5"
                                    />
                                </svg>
                            </button>
                        </div>
                    </ScrollAnimate>
                </div>

                {/* Certificate Lightbox Modal */}
                {selectedCert && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
                        onClick={() => setSelectedCert(null)}
                    >
                        <div
                            className="relative w-full max-w-3xl bg-[var(--primary-bg)] border border-[var(--card-border)] rounded-2xl p-5 md:p-6 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div className="min-w-0">
                                    <h3 className="text-lg md:text-xl font-bold text-[var(--primary-text)] truncate">
                                        {selectedCert.title}
                                    </h3>
                                    <p className="text-xs md:text-sm text-[var(--secondary-text)]">
                                        {selectedCert.issuer} • {selectedCert.date}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedCert(null)}
                                    className="text-sm font-medium px-3.5 py-1.5 rounded-lg bg-[var(--section-bg)] border border-[var(--card-border)] text-[var(--primary-text)] hover:border-[var(--accent)] transition cursor-pointer shrink-0"
                                >
                                    Close
                                </button>
                            </div>

                            <div className="relative w-full aspect-video overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--section-bg)]">
                                <Image
                                    src={selectedCert.image}
                                    alt={`${selectedCert.title} - ${selectedCert.issuer}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 800px"
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Customization Global CSS */}
                <style jsx global>{`
          .certificate-slider .certificate-card {
            box-shadow: none !important;
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease;
          }

          .certificate-slider .certificate-card:hover {
            box-shadow: none !important;
            border-color: var(--accent) !important;
          }

          .certificate-slider .cert-prev:active,
          .certificate-slider .cert-next:active {
            transform: scale(0.95);
          }

          .certificate-slider .swiper-pagination-bullet {
            background: var(--secondary-text) !important;
            opacity: 0.35;
            transition: all 0.3s ease;
          }

          .certificate-slider .swiper-pagination-bullet-active {
            background: var(--accent) !important;
            opacity: 1;
            width: 10px !important;
            height: 10px !important;
            border-radius: 50% !important;
          }
        `}</style>
            </div>
        </section>
    );
}