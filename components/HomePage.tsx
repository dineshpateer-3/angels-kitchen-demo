"use client";

import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  CakeSlice,
  CheckCircle2,
  Clock,
  Flame,
  Gift,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Truck,
  Utensils
} from "lucide-react";
import { Header } from "@/components/Header";
import { SectionHeading } from "@/components/SectionHeading";
import { business, callHref, whatsappHref } from "@/lib/business-config";

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 }
};

function AnimatedSection({
  children,
  className = "",
  id
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      variants={fade}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-butter" aria-label={`${rating} star rating`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`size-4 ${index < rating ? "fill-current" : "text-cream/18"}`}
        />
      ))}
    </div>
  );
}

export function HomePage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  return (
    <main
      id="top"
      className={`overflow-hidden text-cream transition-colors duration-500 ${
        theme === "dark" ? "site-dark bg-[#100b08]" : "site-light bg-[#fff8ef]"
      }`}
    >
      <Header theme={theme} onThemeToggle={() => setTheme((value) => (value === "dark" ? "light" : "dark"))} />
      <Hero />
      <ProofBar />
      <About />
      <MenuUniverse />
      <SignatureShowcase />
      <PopularItems />
      <Gallery />
      <ServicesAndOutlets />
      <Reviews />
      <WhyChooseUs />
      <OrderProcess />
      <Contact />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section className="hero-section relative min-h-[96svh] overflow-hidden bg-cocoa text-cream">
      <Image
        src={business.images.hero.src}
        alt={business.images.hero.alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/62 via-[#100b08]/34 to-[#100b08]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,11,8,0.9),rgba(16,11,8,0.36),rgba(16,11,8,0.78))]" />

      <div className="container-max relative grid min-h-[96svh] items-end gap-8 px-5 pb-10 pt-32 md:px-8 lg:grid-cols-[1fr_0.62fr] lg:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12 }}
          className="max-w-4xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.22em] backdrop-blur">
            <Sparkles className="size-4 text-butter" />
            {business.established}
          </div>
          <h1 className="font-display text-5xl font-semibold leading-[0.9] tracking-normal md:text-8xl">
            {business.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cream/84 md:text-2xl">
            {business.headline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-berry px-6 py-4 text-sm font-bold text-white shadow-lg shadow-black/30 transition hover:bg-[#9f2d3f]"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-5" />
              Order on WhatsApp
            </a>
            <a
              href="#menu"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-cream/28 bg-cream/10 px-6 py-4 text-sm font-bold text-cream backdrop-blur transition hover:bg-cream/18"
            >
              Explore menu
              <ArrowRight className="size-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.25 }}
          className="glass-card rounded-lg p-4"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-butter">Public trust stack</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {business.platformRatings.map((rating) => (
              <div key={rating.source} className="rounded-lg border border-cream/10 bg-black/22 p-4">
                <p className="text-3xl font-black text-cream">{rating.value}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-cream/42">
                  {rating.source}
                </p>
                <p className="mt-2 text-sm text-cream/62">{rating.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProofBar() {
  const facts = [
    business.founders,
    business.outletCount,
    "Desserts, bakery, fast food and street food listed",
    "Defence Colony Main Market outlet"
  ];

  return (
    <section className="border-y border-cream/10 bg-[#160f0b] px-5 py-5">
      <div className="container-max grid gap-3 md:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact} className="flex items-center gap-3 rounded-lg bg-cream/[0.04] p-4">
            <CheckCircle2 className="size-5 shrink-0 text-butter" />
            <p className="text-sm font-semibold leading-6 text-cream/76">{fact}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <AnimatedSection id="about" className="section-pad bg-[#100b08]">
      <div className="container-max grid gap-10 lg:grid-cols-[1fr_0.86fr] lg:items-end">
        <SectionHeading eyebrow="About" title="A Delhi-NCR bakery built around celebration." tone="light">
          {business.story}
        </SectionHeading>
        <div className="grid gap-3">
          {[
            { icon: Store, label: "Category", value: business.category },
            { icon: MapPin, label: "Location", value: business.area },
            { icon: Clock, label: "Listed hours", value: "Open daily, 9AM-10PM" }
          ].map((item) => (
            <div key={item.label} className="glass-card rounded-lg p-5">
              <item.icon className="size-6 text-butter" />
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-cream/42">
                {item.label}
              </p>
              <p className="mt-1 font-semibold leading-7 text-cream">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="container-max mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {business.pressNotes.map((note) => (
          <div key={note} className="rounded-lg border border-cream/10 bg-[#1b120e] p-5">
            <Flame className="size-5 text-berry" />
            <p className="mt-4 text-sm leading-7 text-cream/70">{note}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}

function MenuUniverse() {
  return (
    <AnimatedSection id="menu" className="section-pad bg-[#180f0b]">
      <div className="container-max">
        <SectionHeading eyebrow="Menu universe" title="More than cakes: a full bakery and cafe counter." tone="light">
          Public menus and listing data show a broad range across pastries, celebration cakes, desserts, breads and quick bites.
        </SectionHeading>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {business.menuCategories.map((category, index) => (
            <motion.article
              key={category.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              className="group overflow-hidden rounded-lg border border-cream/10 bg-cream/[0.045]"
            >
              <div className="relative aspect-[5/3] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/14 to-transparent" />
                <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-berry/90 text-white">
                  <Utensils className="size-5" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-3xl font-semibold text-cream">{category.name}</h3>
                <p className="mt-3 text-sm leading-7 text-cream/62">{category.detail}</p>
                <p className="mt-4 rounded-full border border-cream/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-butter">
                  Add prices from live menu
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function SignatureShowcase() {
  const features = [
    {
      title: "Celebration cakes",
      text: "Birthday, anniversary and custom-message cakes with flavours customers already search for.",
      image: "/assets/google-photo-5.jpg"
    },
    {
      title: "Fresh counter appeal",
      text: "Pastry display photos make the site feel active, real and order-ready instead of brochure-like.",
      image: "/assets/google-photo-2.jpg"
    },
    {
      title: "Dessert gifting",
      text: "Cheesecakes, brownies, pastries and dessert boxes can be positioned as quick gifting options.",
      image: "/assets/google-photo-3.jpg"
    }
  ];

  return (
    <AnimatedSection className="section-pad bg-[#100b08]">
      <div className="container-max">
        <div className="grid gap-4 lg:grid-cols-3">
          {features.map((feature) => (
            <article key={feature.title} className="relative min-h-[24rem] overflow-hidden rounded-lg border border-cream/12">
              <Image src={feature.image} alt={feature.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/28 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-butter">Menu moment</p>
                <h3 className="mt-3 font-display text-4xl font-semibold text-cream">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-cream/70">{feature.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function PopularItems() {
  return (
    <AnimatedSection id="popular" className="section-pad bg-[#100b08]">
      <div className="container-max">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Popular items" title="Counter favourites customers already know." tone="light">
            Product names come from public menus, guides and review mentions. Prices stay editable for the owner.
          </SectionHeading>
          <a
            href={callHref}
            className="focus-ring inline-flex w-fit items-center gap-2 rounded-full border border-cream/18 px-5 py-3 text-sm font-bold text-cream transition hover:bg-cream/8"
          >
            <Phone className="size-4" />
            Call for current menu
          </a>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {business.popularItems.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.035 }}
              className="group overflow-hidden rounded-lg border border-cream/10 bg-[#1b120e]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/72 px-3 py-1 text-xs font-bold text-cream backdrop-blur">
                  {item.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-3xl font-semibold text-cream">{item.name}</h3>
                <p className="mt-3 min-h-24 text-sm leading-7 text-cream/62">{item.description}</p>
                <div className="mt-5 flex items-center justify-between border-t border-cream/10 pt-4">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-butter">
                    Price: owner update
                  </span>
                  <CakeSlice className="size-5 text-berry" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function Gallery() {
  return (
    <AnimatedSection id="gallery" className="section-pad bg-[#211510] text-cream">
      <div className="container-max">
        <SectionHeading eyebrow="Gallery" title="A richer photo wall for Instagram-friendly browsing." tone="light">
          These are accessible public listing/profile photos downloaded locally into the project. Replace with owner-approved brand shots before final launch.
        </SectionHeading>
        <div className="mt-10 grid auto-rows-[14rem] gap-4 md:grid-cols-6 md:auto-rows-[13rem]">
          {business.images.gallery.map((image, index) => (
            <div
              key={image.src}
              className={`relative overflow-hidden rounded-lg border border-cream/12 bg-black/30 ${
                index === 0 ? "md:col-span-3 md:row-span-2" : ""
              } ${index === 1 ? "md:col-span-3" : ""} ${
                index === 2 ? "md:col-span-2 md:row-span-2" : ""
              } ${index > 2 ? "md:col-span-2" : ""}`}
            >
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 rounded-full bg-black/58 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cream backdrop-blur">
                {image.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function ServicesAndOutlets() {
  return (
    <AnimatedSection className="section-pad bg-[#100b08]">
      <div className="container-max grid gap-10 lg:grid-cols-[0.95fr_1fr]">
        <div>
          <SectionHeading eyebrow="Service details" title="Useful details a customer wants before ordering." tone="light">
            These are pulled from public service labels and should be confirmed by the owner for the final version.
          </SectionHeading>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {business.serviceOptions.map((option) => (
              <div key={option} className="flex items-center gap-3 rounded-lg border border-cream/10 bg-cream/[0.045] p-4">
                <CheckCircle2 className="size-5 shrink-0 text-butter" />
                <p className="text-sm font-semibold leading-6 text-cream/76">{option}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-lg p-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-butter">Known outlet context</p>
          <h3 className="mt-3 font-display text-4xl font-semibold text-cream">Delhi-NCR footprint</h3>
          <p className="mt-4 text-sm leading-7 text-cream/64">
            Public listings and brand pages mention multiple Angels in My Kitchen outlets. Use this area for a live outlet finder later.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {business.knownOutlets.map((outlet) => (
              <span
                key={outlet}
                className="rounded-full border border-cream/12 bg-black/22 px-3 py-2 text-xs font-bold text-cream/75"
              >
                {outlet}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

function Reviews() {
  return (
    <AnimatedSection id="reviews" className="section-pad bg-[#180f0b]">
      <div className="container-max">
        <SectionHeading eyebrow="Reviews" title="More review proof from public platforms." tone="light">
          Overall profile rating used in this demo: {business.rating.value} from {business.rating.count}. Extra rating sources are shown in the hero.
        </SectionHeading>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {business.reviews.map((review) => (
            <article key={`${review.name}-${review.text}`} className="rounded-lg border border-cream/10 bg-cream/[0.045] p-5">
              <Quote className="size-7 text-berry" />
              <p className="mt-5 min-h-24 text-sm leading-7 text-cream/68">{review.text}</p>
              <div className="mt-5 border-t border-cream/10 pt-4">
                <RatingStars rating={review.rating} />
                <p className="mt-3 font-bold text-cream">{review.name}</p>
                <p className="text-xs uppercase tracking-[0.18em] text-cream/42">{review.source}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

function WhyChooseUs() {
  const icons = [ShieldCheck, CakeSlice, MessageCircle, Gift, HeartHandshake];

  return (
    <AnimatedSection className="section-pad bg-[#100b08]">
      <div className="container-max grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-center">
        <SectionHeading eyebrow="Why choose us" title="Built to convert sweet cravings into orders." tone="light">
          The selling points reflect verified public business information and common bakery ordering needs.
        </SectionHeading>
        <div className="grid gap-3 sm:grid-cols-2">
          {business.whyChoose.map((point, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <div key={point} className="glass-card rounded-lg p-5">
                <Icon className="size-6 text-butter" />
                <p className="mt-4 font-semibold leading-7 text-cream">{point}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

function OrderProcess() {
  const icons = [CakeSlice, MessageCircle, ShieldCheck, Truck];

  return (
    <AnimatedSection className="section-pad bg-[#211510]">
      <div className="container-max">
        <SectionHeading eyebrow="Order process" title="Simple ordering for cakes, pastries and gifting." align="center" tone="light" />
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {business.process.map((step, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <div key={step.title} className="rounded-lg border border-cream/10 bg-black/22 p-5 text-center">
                <div className="mx-auto grid size-14 place-items-center rounded-full bg-berry text-white">
                  <Icon className="size-6" />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-cream/42">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-cream">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-cream/62">{step.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

function Contact() {
  return (
    <AnimatedSection id="contact" className="section-pad bg-[#100b08] text-cream">
      <div className="container-max grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-butter">Contact</p>
          <h2 className="mt-3 font-display text-5xl font-semibold leading-[0.95] text-cream md:text-7xl">
            Ready for a cake order or quick pickup?
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cream/70">{business.description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-berry px-6 py-4 text-sm font-bold text-white"
            >
              <MessageCircle className="size-5" />
              WhatsApp Order
            </a>
            <a
              href={business.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-cream/25 px-6 py-4 text-sm font-bold text-cream"
            >
              <MapPin className="size-5" />
              Open Google Maps
            </a>
          </div>
        </div>
        <div className="glass-card rounded-lg p-5">
          <div className="grid gap-4">
            <ContactRow icon={Phone} label="Phone" value={business.phone} href={callHref} />
            <ContactRow icon={MapPin} label="Address" value={business.address} href={business.mapsLink} />
            <ContactRow icon={Clock} label="Opening hours" value="Public listing: daily, 9AM-10PM" />
          </div>
          <div className="mt-6 rounded-lg bg-black/28 p-5 text-cream">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-butter">Final owner updates</p>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-cream/66">
              {business.placeholders.map((placeholder) => (
                <li key={placeholder}>- {placeholder}</li>
              ))}
            </ul>
          </div>
          <p className="mt-5 text-xs leading-6 text-cream/45">{business.hoursNote}</p>
        </div>
      </div>
    </AnimatedSection>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex gap-4 rounded-lg border border-cream/12 p-4 transition hover:bg-cream/8">
      <Icon className="mt-1 size-5 shrink-0 text-butter" />
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cream/45">{label}</p>
        <p className="mt-1 leading-7 text-cream">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}

function Footer() {
  return (
    <footer className="bg-black px-5 py-10 text-cream">
      <div className="container-max grid gap-8 md:grid-cols-[1fr_0.7fr_0.7fr]">
        <div>
          <p className="font-display text-3xl font-semibold">{business.name}</p>
          <p className="mt-3 max-w-md text-sm leading-7 text-cream/62">{business.tagline}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-butter">Quick links</p>
          <div className="mt-4 grid gap-2">
            {business.nav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-cream/68 transition hover:text-cream">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-butter">Contact</p>
          <p className="mt-4 text-sm leading-7 text-cream/68">{business.phone}</p>
          <p className="text-sm leading-7 text-cream/68">{business.area}</p>
          <div className="mt-4 flex gap-3">
            {business.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-cream transition hover:text-butter"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
