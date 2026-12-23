import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "preact/hooks";

type Shot = { src: string; alt: string; label: string };

type Project = {
  name: string;
  kind: string;
  url?: string;
  host: string;
  desc: string;
  features: string[];
  tags: string[];
  shots: Shot[];
};

const shot = (name: string, alt: string, label: string): Shot => ({ src: `/assets/projects/${name}`, alt, label });

const projects: Project[] = [
  {
    name: "Prime Apostille",
    kind: "WordPress migration + ordering platform",
    url: "https://primeapostille.co.uk",
    host: "primeapostille.co.uk",
    desc: "A UK apostille and document legalisation firm in London. Their WordPress site was broken and hard to keep running, so we moved it to a new stack on Next.js and Supabase. The pages, content, URLs and design stayed the same for customers and for Google. Underneath, everything is new: online ordering, card payments and an admin dashboard for the team.",
    features: [
      "Same pages, content and URLs as the old site, with redirects for old links",
      "Order wizard for apostilles, embassy attestation, solicitor certification and UK documents, with live pricing",
      "Stripe checkout, with every price checked again on the server before payment",
      "Admin dashboard to monitor orders and uploaded documents, and to edit prices, embassies and services",
      "Email login codes and an audit log for the admin team",
    ],
    tags: ["NEXT.JS", "SUPABASE", "STRIPE", "SEO"],
    shots: [
      shot("primeapostille-home", "Prime Apostille homepage with the UK Apostille Service heading and five service tiles", "Home"),
      shot("primeapostille-services", "Order page where the customer chooses apostille, embassy, solicitor, translation or UK document service", "Services"),
      shot("primeapostille-order", "Order wizard with three documents selected and a live fee breakdown in the order summary", "Order"),
      shot("primeapostille-embassies", "Embassies page listing embassy attestation services with prices and processing times", "Embassies"),
    ],
  },
  {
    name: "Expat Money",
    kind: "White-label ordering portal + partner dashboard",
    url: "https://expact-money.vercel.app",
    host: "expact-money.vercel.app",
    desc: "A branded document-ordering portal for Expat Money, run in partnership with Temple Gate Solicitors. People moving abroad order apostilles, embassy attestation, solicitor certification and replacement UK certificates under the Expat Money brand. Orders and payments run through the Prime Apostille platform over a partner API, and Expat Money has its own separate dashboard to follow every order from its channel.",
    features: [
      "Branded order wizard with live pricing, VAT and delivery options",
      "Stripe payments through a server-side partner API, so keys never reach the browser",
      "Separate partner dashboard that shows only Expat Money's orders",
      "Order monitoring with status, line items and customer details, behind email login codes",
    ],
    tags: ["NEXT.JS", "WHITE-LABEL", "STRIPE", "PARTNER API"],
    shots: [
      shot("expatmoney-home", "Expat Money and Temple Gate document order homepage with a Secure Your Documents Abroad heading", "Home"),
      shot("expatmoney-services", "Choose a service section with apostille, embassy, solicitor and UK document order cards and starting prices", "Services"),
      shot("expatmoney-order", "Expat Money order wizard with documents selected and a live fee breakdown", "Order"),
      shot("expatmoney-portal", "Partner portal sign-in for monitoring orders from the Expat Money channel", "Partner login"),
    ],
  },
  {
    name: "Canvas Boards",
    kind: "E-commerce website",
    url: "https://www.canvasboards.lk",
    host: "canvasboards.lk",
    desc: "An online store for Scan Lanka Group, a Sri Lankan maker of white boards, notice boards and teaching equipment since 1998. Customers browse more than 70 products across 20+ categories, pick a size, and order online or request a bulk quote for a school or office.",
    features: [
      "Product catalogue with category filters, search and sorting",
      "Size options with live price ranges on every product",
      "Cart, wishlist, buy now and customer accounts",
      "Bulk & special-order quotes, WhatsApp and live chat",
    ],
    tags: ["E-COMMERCE", "CATALOGUE", "QUOTES", "SEO"],
    shots: [
      shot("canvasboards-home", "Canvas Boards homepage with hero banner of classroom boards", "Home"),
      shot("canvasboards-category", "White board category page with category filters", "Categories"),
      shot("canvasboards-product", "Cork board product page with size options and add to cart", "Product"),
    ],
  },
  {
    name: "The Daily Brew",
    kind: "QR-code digital menu",
    host: "Coffee shop menu",
    desc: "A digital menu for a coffee shop. Guests scan a QR code on the table and flip through a page-turning menu book, and selected items can be turned and zoomed in 3D. The owner edits items, prices, photos and pages from a private dashboard, previews the changes and publishes them in one click.",
    features: [
      "Page-turning menu book that works on phones and desktops",
      "Interactive 3D previews of drinks and pastries",
      "Owner dashboard with draft, preview and publish",
      "Version history with one-click restore",
    ],
    tags: ["NEXT.JS", "SUPABASE", "THREE.JS", "TAILWIND"],
    shots: [
      shot("coffee-home", "The Daily Brew homepage with a café interior and Every Cup Tells a Story heading", "Home"),
      shot("coffee-menu-book", "Open menu book showing the Signature Coffee pages with prices", "Menu book"),
      shot("coffee-3d", "3D preview of a caramel macchiato that visitors can rotate and zoom", "3D preview"),
      shot("coffee-dashboard", "Owner dashboard with menu item counts and quick actions", "Dashboard"),
    ],
  },
];

const Gallery = ({ p }: { p: Project }) => {
  const [active, setActive] = useState(0);
  const current = p.shots[active];
  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Browser window */}
      <div className="rounded-[14px] border border-line bg-white overflow-hidden shadow-[0_18px_40px_-28px_rgba(16,24,40,0.35)]">
        <div className="flex items-center gap-3 px-4 h-9 border-b border-line bg-[#f7f9fc]">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e4e7ec]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#e4e7ec]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#e4e7ec]" />
          </div>
          <div className="flex-1 min-w-0 h-6 rounded-md bg-white border border-line px-3 flex items-center font-mono text-[10px] text-muted truncate">
            {p.host}
          </div>
        </div>
        <div className="relative aspect-[16/10] bg-[#f1f3f7]">
          {p.shots.map((s, i) => (
            <img
              key={s.src}
              src={`${s.src}-1200.webp`}
              srcSet={`${s.src}-640.webp 640w, ${s.src}-1200.webp 1200w`}
              sizes="(min-width: 1024px) 640px, 92vw"
              width="1200"
              height="750"
              loading="lazy"
              alt={s.alt}
              aria-hidden={i !== active}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnails */}
      <div className={`grid gap-2 ${p.shots.length > 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`} role="group" aria-label={`${p.name} screenshots`}>
        {p.shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            aria-label={`Show ${s.label} screenshot`}
            className={`group min-w-0 text-left rounded-[10px] border bg-white p-1 transition-all ${i === active ? "border-accent shadow-[0_0_0_3px_#e8f1fb]" : "border-line hover:border-[#c7d7ec]"}`}
          >
            <span className="block aspect-[16/10] rounded-[7px] overflow-hidden bg-[#f1f3f7]">
              <img src={`${s.src}-640.webp`} width="640" height="400" loading="lazy" alt="" className="w-full h-full object-cover object-top" />
            </span>
            <span className={`block truncate px-0.5 sm:px-1 pt-1.5 pb-0.5 font-mono text-[9px] sm:text-[10px] tracking-[0.02em] sm:tracking-[0.08em] uppercase ${i === active ? "text-accent" : "text-muted group-hover:text-ink"}`}>
              {s.label}
            </span>
          </button>
        ))}
      </div>
      {/* Keep the visible label in sync for screen readers */}
      <span className="sr-only" aria-live="polite">{current.label} screenshot shown</span>
    </div>
  );
};

export const Projects = () => (
  <section className="py-16 bg-paper relative">
    <div id="projects" className="absolute -top-24"></div>
    <div className="container max-w-[1260px] mx-auto px-6">

      {/* Header */}
      <motion.div
        className="space-y-3 mb-10 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3">
          <div className="pre-title-line"></div>
          <div className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">PROJECTS</div>
        </div>
        <h2 className="text-4xl lg:text-[54px] font-medium tracking-tight heading-ink leading-[1.1] pb-1">
          Recent Work
        </h2>
        <p className="text-muted text-[16px] lg:text-[17px] leading-[1.6] max-w-2xl">
          Live products we have designed and built for real businesses.
        </p>
      </motion.div>

      <div className="flex flex-col gap-10 px-4">
        {projects.map((p, idx) => (
          <motion.article
            key={p.name}
            className="frame"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="frame-inner grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-10 p-4 sm:p-6 lg:p-8 items-center">
              <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <Gallery p={p} />
              </div>

              <div className="flex flex-col gap-5">
                <div className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
                  {String(idx + 1).padStart(2, "0")} — {p.kind}
                </div>
                <h3 className="text-2xl lg:text-[38px] font-medium text-ink leading-[1.2] tracking-tight">{p.name}</h3>
                <p className="text-muted text-[16px] leading-[1.6]">{p.desc}</p>
                <ul className="flex flex-col gap-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px] text-ink-2 leading-[1.5]">
                      <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="px-4 py-2 rounded-full border border-[#cfe0f3] bg-accent-soft text-accent text-[10px] font-mono tracking-[0.08em]">
                      {t}
                    </span>
                  ))}
                </div>
                {p.url && (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-2 min-h-11 px-5 rounded-full border border-line bg-white text-[14px] font-medium text-ink transition-all hover:border-[#c7d7ec] hover:text-accent hover:-translate-y-0.5"
                  >
                    Visit {p.host}
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

    </div>
  </section>
);
