import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Briefcase, GraduationCap, Globe, ChevronDown, CheckCircle2, ArrowUpRight } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import photo from "@/imports/53ce3c64-f7bb-43c3-8819-13f307abfeeb.png";

// ═══════════════════════════════════════════════════════════════
//  ЛИЧНЫЕ ДАННЫЕ
// ═══════════════════════════════════════════════════════════════

const ME = {
  firstName: "Мирсодиков",
  lastName: "Нурмухаммад",
  title: "Бухгалтер",
  subtitle: "Налоговый учёт · 1С 8.3 · ВЭД",
  tagline: "Точность. Ответственность. Результат.",
  location: "Ташкент, Узбекистан",
  dob: "13 ноября 2007",
  age: 18,
  available: true,
  phone: "+998 88 487-75-30",
  email: "mir296133@gmail.com",
  whatsapp: "998884877530",
  viber: "998884877530",
  telegram: "mir_acc",
  employment: "Полная занятость",
  format: ["На месте", "Удалённо", "Гибрид"],
  experience: "1 год 4 мес.",
};

const STATS = [
  { value: "25+", label: "Компаний\nодновременно" },
  { value: "1С 8.3", label: "Основной\nинструмент" },
  { value: "3", label: "Языка\nвладения" },
  { value: "B2", label: "Английский\nIELTS" },
];

const EXPERIENCE = [
  {
    company: "Perfect Balance",
    role: "Помощник бухгалтера",
    spec: "Консалтинг",
    period: "Июнь 2025 — настоящее время",
    duration: "1 год 1 мес.",
    points: [
      "Вёл бухгалтерский и налоговый учёт 25+ компаний одновременно",
      "Оформлял контракты через E-kontrakt, учёт ГТД и курсовых разниц",
      "Полный цикл: первичные документы → налоговая отчётность",
      "Импорт / ВЭД: учёт внешнеэкономической деятельности",
    ],
    stack: ["1С 8.3", "Didox", "My3soliq.uz", "Soliq.uz", "Банк-клиент", "E-contract"],
  },
  {
    company: "ABCO International",
    role: "Стажёр-бухгалтер",
    spec: "Академия",
    period: "Январь 2025 — Март 2025",
    duration: "3 мес.",
    points: [
      "Практический бухучёт в 1С 8.3, Didox, My3soliq.uz, Soliq.uz",
      "Работа с финансовыми и налоговыми документами",
      "Понимание рабочего процесса бухгалтерского отдела",
    ],
    stack: ["1С 8.3", "Didox", "Soliq.uz", "Банк-клиент"],
  },
];

const SKILLS_SOFT = ["1С 8.3", "1С: Бухгалтерия", "Didox.uz", "My3soliq.uz", "Soliq.uz", "E-kontrakt", "Банк-клиент"];
const SKILLS_HARD = ["Бухгалтерский учёт", "Налоговый учёт", "Налоговый кодекс", "Первичные документы", "Отчёт о прибылях/убытках", "ГТД", "Курсовые разницы", "ВЭД / Импорт", "Экспертиза документов"];

const EDUCATION = [
  { institution: "Westminster International University", field: "Финансы", year: "2025–2028", badge: "Бакалавриат" },
  { institution: "Interhouse Lyceum, Ташкент", field: "IT", year: "2025", badge: "Диплом" },
  { institution: "НОУ ABCO International Accounting and Finance Academy", field: "Международный бухучёт и финансы", year: "2025", badge: "Курс" },
];

const LANGUAGES = [
  { lang: "Узбекский", level: "Родной", pct: 100 },
  { lang: "Русский", level: "C1 — Свободно", pct: 88 },
  { lang: "Английский", level: "B2 — IELTS", pct: 72 },
];

// Дизайн-токены (Минималистичный премиальный темный стиль Apple)
const C = {
  bg: "#000000",          // Абсолютно черный благородный фон
  surface: "#111112",     // Тонкие карточки в стиле Apple Сards
  surfaceHover: "#1c1c1e",
  neon: "#00E5A0",
  neonDim: "rgba(0,229,160,0.08)",
  neonBorder: "rgba(0,229,160,0.15)",
  neonGlow: "0 8px 32px rgba(0,229,160,0.08)",
  gold: "#A2845E",        // Более приглушенное, дорогое золото (как Desert Titanium в iPhone)
  text: "#F5F5F7",        // Белый системный Apple-цвет
  textMuted: "#86868B",   // Серый подзаголовочный цвет Apple
  border: "rgba(255,255,255,0.08)",
  borderSubtle: "rgba(255,255,255,0.04)",
};

const NAV = [
  { label: "Опыт", id: "experience" },
  { label: "Навыки", id: "skills" },
  { label: "Образование", id: "education" },
  { label: "Контакты", id: "contact" },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const goto = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', sans-serif", minHeight: "100vh", letterSpacing: "-0.01em" }}>

      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(0,0,0,0.75)" : "transparent",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: scrolled ? `1px solid ${C.border}` : "1px solid transparent",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-[54px] flex items-center justify-between">
          <span
            className="text-[14px] font-semibold tracking-wider uppercase"
            style={{ color: C.text }}
          >
            МН
          </span>
          <div className="flex items-center gap-6 md:gap-8">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => goto(n.id)}
                className="text-[12px] font-medium transition-colors duration-200 navbar-link"
                style={{ color: C.textMuted }}
                onMouseEnter={(e) => (e.currentTarget.style.color = C.text)}
                onMouseLeave={(e) => (e.currentTarget.style.color = C.textMuted)}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── HERO (APPLE RE-DESIGNED) ───────────────────────── */}
      <section className="relative min-h-screen flex flex-col md:flex-row items-stretch pt-[54px]">
        
        {/* Контентная левая часть */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 md:py-20 z-10 bg-black">
          <div className="max-w-md mx-auto md:mx-0 w-full">
            
            {/* Статус-badge */}
            {ME.available && (
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-medium tracking-wide mb-6"
                style={{
                  background: C.neonDim,
                  color: C.neon,
                  border: `1px solid ${C.neonBorder}`,
                }}
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-65" style={{ background: C.neon }} />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5" style={{ background: C.neon }} />
                </span>
                Доступен к предложениям
              </div>
            )}

            {/* Имя и Фамилия — Чистый глянец Apple */}
            <h1
              className="tracking-tight font-bold"
              style={{
                fontSize: "clamp(38px, 5vw, 64px)",
                lineHeight: 1.05,
                color: C.text,
              }}
            >
              {ME.firstName}
              <br />
              <span style={{ color: C.neon }}>
                {ME.lastName}
              </span>
            </h1>

            {/* Профессия */}
            <div className="mt-6">
              <p className="text-[22px] font-medium tracking-tight" style={{ color: C.text }}>
                {ME.title}
              </p>
              <p className="text-[15px] mt-1" style={{ color: C.textMuted }}>
                {ME.subtitle}
              </p>
            </div>

            {/* Слоган */}
            <p
              className="text-[12px] tracking-[0.15em] uppercase mt-6 font-semibold"
              style={{ color: C.gold }}
            >
              {ME.tagline}
            </p>

            {/* Локация */}
            <div className="flex items-center gap-3 mt-6 text-[14px]" style={{ color: C.textMuted }}>
              <span className="flex items-center gap-1.5">
                <MapPin size={14} style={{ color: C.textMuted }} />
                {ME.location}
              </span>
              <span>•</span>
              <span>{ME.age} лет</span>
            </div>

            {/* Форматы работы */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {ME.format.map((f) => (
                <span
                  key={f}
                  className="text-[12px] px-2.5 py-0.5 rounded-md font-medium"
                  style={{
                    background: "#1c1c1e",
                    color: C.text,
                    border: `1px solid ${C.border}`,
                  }}
                >
                  {f}
                </span>
              ))}
            </div>

            {/* Кнопки призыва к действию (CTA) */}
            <div className="flex flex-wrap gap-3 mt-8">
              <a
                href={`mailto:${ME.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium transition-transform active:scale-95 duration-200"
                style={{
                  background: C.text,
                  color: C.bg,
                }}
              >
                <Mail size={14} />
                Написать
              </a>
              <a
                href={`tel:${ME.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium transition-colors duration-200"
                style={{
                  background: "transparent",
                  color: C.text,
                  border: `1px solid ${C.border}`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = C.textMuted)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.border)}
              >
                <Phone size={14} style={{ color: C.textMuted }} />
                {ME.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Правая часть с фото: на десктопе 50% экрана, на мобилках сверху на всю ширину */}
        <div className="relative rounded-full w-full w-10 md:w-[48%] min-h-[50vh] md:min-h-0 order-first md:order-last overflow-hidden bg-[#0A0A0B]">
          <ImageWithFallback
            src={photo}
            alt="Мирсодиков Нурмухаммад"
            className="w-full h-full object-cover object-top absolute inset-0"
            style={{ filter: "contrast(1.02) brightness(0.9)" }}
          />
          {/* Мягкое затемнение снизу для мобильных устройств */}
          <div
            className="absolute inset-0 block md:hidden"
            style={{
              background: `linear-gradient(to top, ${C.bg} 0%, transparent 40%)`,
            }}
          />
          {/* Легкий аккуратный градиент слева для десктопов, чтобы плавно уйти в черный стык */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background: `linear-gradient(to right, ${C.bg} 0%, transparent 15%)`,
            }}
          />
        </div>
      </section>

      {/* ── STATS BAR ───────────────────────────────────────── */}
      <section id="stats" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <div
              key={i}
              className="flex flex-col p-6 rounded-2xl"
              style={{ background: C.surface, border: `1px solid ${C.border}` }}
            >
              <span
                className="text-[32px] font-bold tracking-tight mb-1"
                style={{ color: C.neon }}
              >
                {s.value}
              </span>
              <span
                className="text-[12px] leading-snug whitespace-pre-line"
                style={{ color: C.textMuted }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── ОПЫТ ────────────────────────────────────────────── */}
      <section id="experience" className="max-w-6xl mx-auto px-6 py-12">
        <SectionHead icon={<Briefcase size={15} />} label="Опыт работы" />
        <div className="flex flex-col gap-4 mt-8">
          {EXPERIENCE.map((job, i) => (
            <JobCard key={i} job={job} />
          ))}
        </div>
      </section>

      {/* ── НАВЫКИ ──────────────────────────────────────────── */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-12">
        <SectionHead icon={<span className="text-[15px]">⚡</span>} label="Навыки" />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-[12px] font-semibold tracking-wider uppercase mb-4" style={{ color: C.textMuted }}>
              Программное обеспечение
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILLS_SOFT.map((s) => <Pill key={s} label={s} neon />)}
            </div>
          </div>
          <div>
            <p className="text-[12px] font-semibold tracking-wider uppercase mb-4" style={{ color: C.textMuted }}>
              Бухгалтерия и учёт
            </p>
            <div className="flex flex-wrap gap-2">
              {SKILLS_HARD.map((s) => <Pill key={s} label={s} />)}
            </div>
          </div>
        </div>
      </section>

      {/* ── ЯЗЫКИ ───────────────────────────────────────────── */}
      <section id="languages" className="max-w-6xl mx-auto px-6 py-12">
        <SectionHead icon={<Globe size={15} />} label="Языки" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {LANGUAGES.map((l) => (
            <div
              key={l.lang}
              className="rounded-2xl p-6"
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
              }}
            >
              <p className="font-semibold text-[17px] mb-1" style={{ color: C.text }}>
                {l.lang}
              </p>
              <p className="text-[13px] mb-4" style={{ color: C.textMuted }}>{l.level}</p>
              <div className="h-[3px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${l.pct}%`,
                    background: C.neon,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ОБРАЗОВАНИЕ ─────────────────────────────────────── */}
      <section id="education" className="max-w-6xl mx-auto px-6 py-12">
        <SectionHead icon={<GraduationCap size={15} />} label="Образование" />
        <div className="flex flex-col gap-3 mt-8">
          {EDUCATION.map((edu, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-200"
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = C.textMuted)}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.border)}
            >
              <div>
                <span
                  className="text-[11px] px-2 py-0.5 rounded-full font-medium mb-2 inline-block"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    color: C.text,
                  }}
                >
                  {edu.badge}
                </span>
                <p className="font-semibold text-[16px]" style={{ color: C.text }}>
                  {edu.institution}
                </p>
                <p className="text-[14px] mt-0.5" style={{ color: C.textMuted }}>{edu.field}</p>
              </div>
              <span className="text-[14px] font-medium shrink-0" style={{ color: C.neon }}>
                {edu.year}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT CTA ─────────────────────────────────────── */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-12 pb-24">
        <div
          className="rounded-3xl p-8 md:p-12 relative overflow-hidden"
          style={{
            background: C.surface,
            border: `1px solid ${C.border}`,
          }}
        >
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <div>
              <p className="text-[12px] font-semibold tracking-wider uppercase mb-2" style={{ color: C.neon }}>
                Готов к работе
              </p>
              <h2 className="text-[32px] md:text-[40px] font-bold tracking-tight leading-tight" style={{ color: C.text }}>
                Давайте работать
                <br />
                <span>вместе.</span>
              </h2>
              <p className="text-[14px] mt-2" style={{ color: C.textMuted }}>
                {ME.age} лет · {ME.location} · Опыт {ME.experience}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                <MessengerBadge label="WhatsApp" href={`https://wa.me/${ME.whatsapp}`} color="#25D366" />
                <MessengerBadge label="Viber" href={`viber://chat?number=${ME.viber}`} color="#7360F2" />
                <MessengerBadge label="Telegram" href={`https://t.me/${ME.telegram}`} color="#2AABEE" />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 w-full md:w-auto min-w-[240px]">
              <a
                href={`mailto:${ME.email}`}
                className="group flex items-center gap-3 px-5 py-3 rounded-xl text-[14px] font-medium justify-center md:justify-start transition-colors duration-200"
                style={{
                  background: C.text,
                  color: C.bg,
                }}
              >
                <Mail size={15} />
                {ME.email}
                <ArrowUpRight size={14} className="ml-auto hidden md:block opacity-60" />
              </a>
              <a
                href={`tel:${ME.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-3 px-5 py-3 rounded-xl text-[14px] font-medium justify-center md:justify-start transition-colors duration-200"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  color: C.text,
                  border: `1px solid ${C.border}`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = C.textMuted)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = C.border)}
              >
                <Phone size={15} style={{ color: C.textMuted }} />
                {ME.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer
        className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-[13px]"
        style={{ borderTop: `1px solid ${C.border}`, color: C.textMuted }}
      >
        <span className="font-semibold text-white">МН</span>
        <span>© {new Date().getFullYear()} {ME.firstName} {ME.lastName}</span>
        <span className="hidden sm:inline">Ташкент, Узбекистан</span>
      </footer>
    </div>
  );
}

// ── ПЕРЕИСПОЛЬЗУЕМЫЕ КОМПОНЕНТЫ ───────────────────────────────

function SectionHead({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 pb-4" style={{ borderBottom: `1px solid ${C.border}` }}>
      <span style={{ color: C.textMuted }}>{icon}</span>
      <h2 className="text-[13px] tracking-wider uppercase font-semibold" style={{ color: C.text }}>
        {label}
      </h2>
    </div>
  );
}

function JobCard({ job }: { job: typeof EXPERIENCE[0] }) {
  const [open, setOpen] = useState(true);

  return (
    <div
      className="rounded-2xl overflow-hidden transition-colors duration-200"
      style={{
        background: C.surface,
        border: `1px solid ${open ? C.neonBorder : C.border}`,
      }}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-3 mb-1.5">
            <span
              className="text-[11px] px-2 py-0.5 rounded-full font-medium"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: C.text,
              }}
            >
              {job.spec}
            </span>
            <span className="text-[13px]" style={{ color: C.textMuted }}>{job.duration}</span>
          </div>
          <p className="font-semibold text-[18px]" style={{ color: C.text }}>
            {job.role}
          </p>
          <p className="text-[14px]" style={{ color: C.textMuted }}>
            {job.company} · {job.period}
          </p>
        </div>
        <ChevronDown
          size={18}
          className="shrink-0 mt-1 transition-transform duration-300"
          style={{ color: C.textMuted, transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>

      {open && (
        <div
          className="px-6 pb-6 pt-4"
          style={{ borderTop: `1px solid ${C.border}` }}
        >
          <ul className="flex flex-col gap-2.5 mb-5">
            {job.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[14px]" style={{ color: C.text }}>
                <CheckCircle2 size={15} className="shrink-0 mt-0.5" style={{ color: C.neon }} />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-1.5">
            {job.stack.map((s) => (
              <span
                key={s}
                className="text-[12px] px-2.5 py-0.5 rounded-md"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  color: C.textMuted,
                  border: `1px solid ${C.border}`,
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Pill({ label, neon }: { label: string; neon?: boolean }) {
  return (
    <span
      className="text-[13px] px-3 py-1 rounded-full cursor-default"
      style={{
        background: neon ? C.neonDim : "rgba(255,255,255,0.03)",
        color: neon ? C.neon : C.text,
        border: `1px solid ${neon ? C.neonBorder : C.border}`,
      }}
    >
      {label}
    </span>
  );
}

function MessengerBadge({ label, href, color }: { label: string; href: string; color: string }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-medium transition-opacity duration-150 hover:opacity-80"
      style={{
        background: `${color}12`,
        color,
        border: `1px solid ${color}25`,
      }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      {label}
    </a>
  );
}