/**
 * MattiBurger — Home Page
 * Design: Warm Industrial Glow
 * Dark charcoal background, amber/orange accents
 * Fonts: Playfair Display (headings) + DM Sans (body)
 */

import { useEffect, useRef, useState } from "react";
import { MapPin, Clock, Star, ChevronDown, Phone, Instagram, Facebook } from "lucide-react";

// ── Image URLs (CDN) ──────────────────────────────────────────
const HERO_BURGER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437606183/AtUy3YoWvGgq4viqXdB7XM/hero-burger-eA2f8mt7VXuqBzM6uoZwid.webp";
const FRIES_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437606183/AtUy3YoWvGgq4viqXdB7XM/fries-hero-7SqGW9kUVeFLNVbVb8vyDH.webp";
const BREAKFAST_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437606183/AtUy3YoWvGgq4viqXdB7XM/breakfast-hero-ZFvkpbBXRpifzCFEfN6AP9.webp";
const SMOKIBURGER_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663437606183/AtUy3YoWvGgq4viqXdB7XM/smokiburger-jFC4iFqieAJop8JYtqMkqq.webp";

// ── Types ─────────────────────────────────────────────────────
interface Review {
  text: string;
  author: string;
  rating: number;
  highlight?: string;
}

interface MenuItem {
  name: string;
  description: string;
  tag?: string;
  image: string;
}

// ── Data ──────────────────────────────────────────────────────
const reviews: Review[] = [
  {
    text: "Заведение супер, всегда быстро и вкусно, в зале чисто, персонал приветливый и улыбчивый, ещё не раз вернемся сюда!",
    author: "Анна К.",
    rating: 5,
    highlight: "быстро и вкусно",
  },
  {
    text: "Всё нравится, готовят вкусно, картошка — просто бомба, хорошо пожарена, свежая, а не солома. Предпочитаю заказывать с машины, готовят быстро. Отдельная тема — смокибургер!",
    author: "Дмитрий В.",
    rating: 5,
    highlight: "смокибургер",
  },
  {
    text: "Очень вкусные завтраки, очень вкусные бургеры. Очень приятный персонал.",
    author: "Мария Л.",
    rating: 5,
    highlight: "вкусные завтраки",
  },
  {
    text: "Недавно посетила это заведение! Обслуживание быстрое и качественное. Еда очень понравилась. В заведении чисто и комфортно.",
    author: "Елена П.",
    rating: 5,
    highlight: "чисто и комфортно",
  },
];

const menuItems: MenuItem[] = [
  {
    name: "Смокибургер",
    description: "Сочная говяжья котлета, BBQ-соус, карамелизованный лук, чёрная булочка",
    tag: "Хит",
    image: SMOKIBURGER_IMG,
  },
  {
    name: "Хрустящая картошка",
    description: "Свежая, золотистая, хрустящая снаружи и мягкая внутри. Просто бомба!",
    tag: "Любимое",
    image: FRIES_IMG,
  },
  {
    name: "Завтраки",
    description: "Сытные и вкусные завтраки с яйцом, беконом и сыром на свежей булочке",
    tag: "Утро",
    image: BREAKFAST_IMG,
  },
];

// ── Hooks ─────────────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

// ── Sub-components ────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-amber-400 text-amber-400" : "text-gray-600"}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="glow-card rounded-lg p-6 flex flex-col gap-4"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${index * 0.12}s, transform 0.6s ease ${index * 0.12}s`,
      }}
    >
      <StarRating rating={review.rating} />
      <p className="text-sm leading-relaxed text-gray-300 font-light">
        "{review.text}"
      </p>
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
        <span className="text-xs font-medium text-amber-400">{review.author}</span>
        {review.highlight && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-400 border border-amber-400/20">
            {review.highlight}
          </span>
        )}
      </div>
    </div>
  );
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="glow-card rounded-xl overflow-hidden group"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`,
      }}
    >
      <div className="relative overflow-hidden h-52">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {item.tag && (
          <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-400 text-black uppercase tracking-wider">
            {item.tag}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          {item.name}
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useInView(0.2);
  const statsRef = useInView(0.2);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ── Navigation ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[oklch(0.13_0.008_285/0.95)] backdrop-blur-md border-b border-white/5 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-full bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-400/30 group-hover:shadow-amber-400/50 transition-shadow">
              <span className="text-black font-black text-sm" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}>MB</span>
            </div>
            <span
              className="text-white font-bold text-lg hidden sm:block"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              MattiBurger
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Меню", id: "menu" },
              { label: "О нас", id: "about" },
              { label: "Отзывы", id: "reviews" },
              { label: "Контакты", id: "contacts" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm text-gray-400 hover:text-amber-400 transition-colors duration-200 font-medium tracking-wide"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://yandex.ru/maps/?text=ТРЦ+Европа+Калининград"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber text-xs py-2 px-4 rounded"
            >
              Найти нас
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-400 hover:text-amber-400 transition-colors p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Меню"
          >
            <div className="w-5 flex flex-col gap-1">
              <span className={`block h-0.5 bg-current transition-all ${mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all ${mobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all ${mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[oklch(0.15_0.008_285)] border-t border-white/5 py-4">
            <div className="container flex flex-col gap-3">
              {[
                { label: "Меню", id: "menu" },
                { label: "О нас", id: "about" },
                { label: "Отзывы", id: "reviews" },
                { label: "Контакты", id: "contacts" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-gray-300 hover:text-amber-400 transition-colors py-2 font-medium"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero Section ── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        id="hero"
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={HERO_BURGER}
            alt="MattiBurger hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        </div>

        {/* Content */}
        <div className="relative z-10 container">
          <div className="max-w-2xl">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 mb-6"
              style={{ animation: "fadeIn 0.8s ease forwards" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-amber-400 text-xs font-medium tracking-widest uppercase">
                Кафе быстрого питания · Калининград
              </span>
            </div>

            {/* Heading */}
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                animation: "fadeUp 0.9s ease 0.1s both",
              }}
            >
              Вкусно.
              <br />
              <span className="text-amber-400">Быстро.</span>
              <br />
              Всегда.
            </h1>

            {/* Subtext */}
            <p
              className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg font-light"
              style={{ animation: "fadeUp 0.9s ease 0.25s both" }}
            >
              Бургеры, которые запоминаются. Картошка, которую называют бомбой.
              Завтраки, с которых хочется начинать каждый день.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-4"
              style={{ animation: "fadeUp 0.9s ease 0.4s both" }}
            >
              <button
                onClick={() => scrollToSection("menu")}
                className="btn-amber"
              >
                Смотреть меню
              </button>
              <button
                onClick={() => scrollToSection("contacts")}
                className="flex items-center gap-2 px-6 py-3 rounded border border-white/20 text-white hover:border-amber-400/50 hover:text-amber-400 transition-all duration-200 text-sm font-medium uppercase tracking-wider"
              >
                <MapPin size={14} />
                Как добраться
              </button>
            </div>

            {/* Stats */}
            <div
              className="flex gap-8 mt-12 pt-8 border-t border-white/10"
              style={{ animation: "fadeUp 0.9s ease 0.55s both" }}
            >
              {[
                { value: "5★", label: "Рейтинг" },
                { value: "Быстро", label: "Обслуживание" },
                { value: "Чисто", label: "В зале" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-black text-amber-400" style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={() => scrollToSection("menu")}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500 hover:text-amber-400 transition-colors"
          style={{ animation: "fadeIn 1s ease 1s both" }}
        >
          <span className="text-xs uppercase tracking-widest">Листать</span>
          <ChevronDown size={16} className="animate-bounce" />
        </button>
      </section>

      {/* ── About Section ── */}
      <section id="about" className="py-24 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-400/5 blur-3xl pointer-events-none" />

        <div className="container">
          <div
            ref={aboutRef.ref}
            className="grid lg:grid-cols-2 gap-16 items-center"
            style={{
              opacity: aboutRef.inView ? 1 : 0,
              transform: aboutRef.inView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            {/* Text */}
            <div>
              <div className="section-divider" />
              <h2
                className="text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Место, куда хочется
                <span className="text-amber-400"> вернуться</span>
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-6 font-light">
                MattiBurger — это не просто кафе быстрого питания. Это место, где каждый бургер
                готовится с душой, картошка всегда свежая и хрустящая, а персонал встречает
                вас с улыбкой.
              </p>
              <p className="text-gray-400 text-base leading-relaxed mb-8 font-light">
                Мы находимся в ТРЦ Европа в самом центре Калининграда. Удобная парковка,
                возможность заказа с машины, чистый зал — всё для вашего комфорта.
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "⚡", label: "Быстрое обслуживание" },
                  { icon: "✨", label: "Всегда чисто" },
                  { icon: "😊", label: "Приветливый персонал" },
                  { icon: "🚗", label: "Заказ с машины" },
                ].map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/3 border border-white/5"
                  >
                    <span className="text-xl">{feature.icon}</span>
                    <span className="text-sm text-gray-300 font-medium">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image collage */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
                <img
                  src={HERO_BURGER}
                  alt="Наши бургеры"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-amber-400 text-black rounded-xl p-4 shadow-xl shadow-amber-400/30">
                <div className="text-2xl font-black" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>5.0</div>
                <div className="flex gap-0.5 mt-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={10} className="fill-black text-black" />
                  ))}
                </div>
                <div className="text-xs font-semibold mt-1 opacity-70">Рейтинг</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="py-12 border-y border-white/5 bg-[oklch(0.16_0.008_285)]">
        <div
          ref={statsRef.ref}
          className="container"
          style={{
            opacity: statsRef.inView ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "100%", label: "Свежие продукты" },
              { value: "5★", label: "Средний рейтинг" },
              { value: "Быстро", label: "Время ожидания" },
              { value: "ТРЦ Европа", label: "Расположение" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  opacity: statsRef.inView ? 1 : 0,
                  transform: statsRef.inView ? "translateY(0)" : "translateY(20px)",
                  transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
                }}
              >
                <div
                  className="text-3xl font-black text-amber-400 mb-1"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Menu Section ── */}
      <section id="menu" className="py-24 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-amber-400/5 blur-3xl pointer-events-none" />

        <div className="container">
          {/* Header */}
          <div className="mb-14">
            <div className="section-divider" />
            <h2
              className="text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Наши хиты
            </h2>
            <p className="text-gray-400 max-w-xl font-light">
              Блюда, о которых говорят наши гости. Каждое — с характером.
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {menuItems.map((item, i) => (
              <MenuCard key={item.name} item={item} index={i} />
            ))}
          </div>

          {/* Drive-thru callout */}
          <div className="mt-12 p-6 rounded-xl border border-amber-400/20 bg-amber-400/5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="text-3xl">🚗</div>
            <div>
              <h3 className="text-white font-semibold mb-1">Заказ с машины</h3>
              <p className="text-gray-400 text-sm font-light">
                Не выходя из автомобиля — быстро, удобно, вкусно. Подъезжайте прямо к окошку!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reviews Section ── */}
      <section id="reviews" className="py-24 bg-[oklch(0.15_0.008_285)] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-amber-400/4 blur-3xl pointer-events-none" />

        <div className="container relative z-10">
          {/* Header */}
          <div className="mb-14">
            <div className="section-divider" />
            <h2
              className="text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Что говорят гости
            </h2>
            <p className="text-gray-400 font-light">
              Реальные отзывы реальных людей.
            </p>
          </div>

          {/* Review grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} index={i} />
            ))}
          </div>

          {/* Overall rating */}
          <div className="mt-12 flex flex-col sm:flex-row items-center gap-6 p-8 rounded-2xl glow-card">
            <div className="text-center sm:text-left">
              <div
                className="text-7xl font-black text-amber-400"
                style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.02em" }}
              >
                5.0
              </div>
              <div className="flex gap-1 justify-center sm:justify-start mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <div className="w-px h-16 bg-white/10 hidden sm:block" />
            <div>
              <p className="text-white font-semibold text-lg mb-1">Отличный рейтинг</p>
              <p className="text-gray-400 text-sm font-light max-w-sm">
                Наши гости ставят нам высшие оценки за вкус, скорость и чистоту.
                Приходите убедиться сами!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Location / Contacts Section ── */}
      <section id="contacts" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-400/5 blur-3xl pointer-events-none" />

        <div className="container">
          <div className="mb-14">
            <div className="section-divider" />
            <h2
              className="text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Где нас найти
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4 p-5 rounded-xl glow-card">
                <div className="w-10 h-10 rounded-full bg-amber-400/15 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Адрес</h3>
                  <p className="text-gray-400 text-sm font-light">
                    ТРЦ Европа, Театральная улица, 30
                    <br />
                    Калининград
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 p-5 rounded-xl glow-card">
                <div className="w-10 h-10 rounded-full bg-amber-400/15 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">Режим работы</h3>
                  <div className="space-y-1">
                    {[
                      { days: "Пн — Пт", hours: "10:00 — 22:00" },
                      { days: "Сб — Вс", hours: "10:00 — 23:00" },
                    ].map((row) => (
                      <div key={row.days} className="flex justify-between gap-8 text-sm">
                        <span className="text-gray-500">{row.days}</span>
                        <span className="text-gray-300 font-medium">{row.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="flex gap-4 p-5 rounded-xl glow-card">
                <div className="w-10 h-10 rounded-full bg-amber-400/15 flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-amber-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold mb-3">Мы в соцсетях</h3>
                  <div className="flex gap-3">
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-amber-400/10 border border-white/5 hover:border-amber-400/30 text-gray-400 hover:text-amber-400 transition-all text-sm"
                    >
                      <Instagram size={14} />
                      Instagram
                    </a>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-amber-400/10 border border-white/5 hover:border-amber-400/30 text-gray-400 hover:text-amber-400 transition-all text-sm"
                    >
                      <Facebook size={14} />
                      VK
                    </a>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <a
                href="https://yandex.ru/maps/?text=ТРЦ+Европа+Театральная+30+Калининград"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber inline-flex items-center gap-2 w-full justify-center"
              >
                <MapPin size={16} />
                Открыть в Яндекс.Картах
              </a>
            </div>

            {/* Map embed */}
            <div className="rounded-2xl overflow-hidden border border-white/8 shadow-2xl" style={{ height: "420px" }}>
              <iframe
                src="https://yandex.ru/map-widget/v1/?ll=20.5144%2C54.7104&z=16&pt=20.5144%2C54.7104%2Cpm2rdm&text=ТРЦ%20Европа%20Калининград"
                width="100%"
                height="100%"
                frameBorder="0"
                title="MattiBurger на карте"
                className="w-full h-full"
                style={{ filter: "brightness(0.85) contrast(1.1) saturate(0.8)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 border-t border-white/5 bg-[oklch(0.11_0.008_285)]">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center">
                <span className="text-black font-black text-xs" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>MB</span>
              </div>
              <div>
                <div className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
                  MattiBurger
                </div>
                <div className="text-gray-600 text-xs">Кафе быстрого питания</div>
              </div>
            </div>

            {/* Nav */}
            <div className="flex gap-6 text-xs text-gray-500">
              {[
                { label: "Меню", id: "menu" },
                { label: "О нас", id: "about" },
                { label: "Отзывы", id: "reviews" },
                { label: "Контакты", id: "contacts" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-amber-400 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Copyright */}
            <div className="text-xs text-gray-600">
              © {new Date().getFullYear()} MattiBurger. Калининград
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
