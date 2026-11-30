"use client";

import { useState } from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Camera, MapPin, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import frontal from "@/assets/frontal.png";
import patioDia from "@/assets/patio-dia.jpg";
import entradaLateral from "@/assets/entrada-lateral.jpg";
import patio from "@/assets/patio.png";
import t1Principal from "@/assets/t1-principal.jpg";
import varanda from "@/assets/varanda.png";
import rpb47 from "@/assets/rpb-47.png";
import restauranteNovo from "@/assets/restaurante-novo.png";
import lazer1 from "@/assets/lazer-1.jpg";
import disco from "@/assets/disco.jpg";
import bilenePraia from "@/assets/bilene-praia.jpg";
import principal from "@/assets/principal.png";
import fotoArtistica from "@/assets/foto-artistica.png";

const galleryImages = [
  { src: principal, altKey: "gallery.images.property", span: "md:col-span-2 md:row-span-2" },
  { src: frontal, altKey: "gallery.images.front", span: "" },
  { src: disco, altKey: "gallery.images.nightclub", span: "" },
  { src: fotoArtistica, altKey: "gallery.images.art", span: "" },
  { src: patio, altKey: "gallery.images.courtyard", span: "" },
  { src: t1Principal, altKey: "gallery.images.apartmentT1", span: "" },
  { src: varanda, altKey: "gallery.images.balcony", span: "" },
  { src: rpb47, altKey: "gallery.images.interior", span: "" },
  { src: restauranteNovo, altKey: "gallery.images.restaurant", span: "" },
  { src: lazer1, altKey: "gallery.images.leisure", span: "" },
  { src: patioDia, altKey: "gallery.images.daylightCourtyard", span: "" },
  { src: entradaLateral, altKey: "gallery.images.sideEntrance", span: "" },
  { src: bilenePraia, altKey: "gallery.images.beach", span: "md:col-span-2" },
];

const Galeria = () => {
  const { t } = useLanguage();
  const [selectedImg, setSelectedImg] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImg(index);
  const closeLightbox = () => setSelectedImg(null);
  const nextImg = () => setSelectedImg((prev) => (prev !== null ? (prev + 1) % galleryImages.length : null));
  const prevImg = () => setSelectedImg((prev) => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : null));

  return (
    <Layout>
      <PageHeader title={t("gallery.title")} subtitle={t("gallery.subtitle")} />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-amber rounded-full flex items-center justify-center text-accent-foreground">
              <Camera size={20} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight">{t("gallery.photos")}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className={`gallery-item cursor-pointer ${img.span} h-48 sm:h-auto ${img.span ? "sm:h-full" : "sm:h-48"}`}
                onClick={() => openLightbox(index)}
              >
                <img src={img.src} alt={t(img.altKey)} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          {/* Lightbox */}
          {selectedImg !== null && (
            <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10">
              <button 
                onClick={closeLightbox}
                className="absolute top-6 right-6 text-white hover:text-amber transition-colors z-[110]"
                aria-label={t("gallery.close")}
              >
                <X size={32} />
              </button>
              
              <button 
                onClick={prevImg}
                className="absolute left-4 md:left-10 text-white hover:text-amber transition-colors z-[110]"
                aria-label={t("gallery.previous")}
              >
                <ChevronLeft size={48} />
              </button>

              <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
                <img 
                  src={galleryImages[selectedImg].src} 
                  alt={t(galleryImages[selectedImg].altKey)} 
                  className="max-w-full max-h-full object-contain shadow-2xl animate-fade-in"
                />
                <p className="absolute bottom-[-40px] left-0 right-0 text-center text-white font-body text-sm">
                  {t(galleryImages[selectedImg].altKey)}
                </p>
              </div>

              <button 
                onClick={nextImg}
                className="absolute right-4 md:right-10 text-white hover:text-amber transition-colors z-[110]"
                aria-label={t("gallery.next")}
              >
                <ChevronRight size={48} />
              </button>
            </div>
          )}

          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-amber rounded-full flex items-center justify-center text-accent-foreground">
              <MapPin size={20} />
            </div>
            <h3 className="text-2xl font-bold tracking-tight">{t("gallery.location")}</h3>
          </div>
          <div className="rounded-sm overflow-hidden shadow-2xl min-h-[400px] w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1710345678901!6m8!1m7!1sCAoSLEFGMVFpcE9QZzVfXzVfXzVfXzVfXzVfXzVfXzVfXzVfXzVfXzVfXzVfXzVf!2m2!1d-25.2795538!2d33.2490682!3f0!4f0!5f0.7820865974627469"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Residencial Paraíso Bilene - ${t("gallery.location")}`}
              className="w-full h-full"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Galeria;