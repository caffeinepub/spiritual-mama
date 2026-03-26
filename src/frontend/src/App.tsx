import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { useActor } from "./hooks/useActor";

// ── Fade-up animation variants ────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: i * 0.12,
    },
  }),
};

// ── Nav links ─────────────────────────────────────────────
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "The Pathway", href: "#pathway" },
  { label: "Community", href: "#community" },
];

// ── Animal layer data ─────────────────────────────────────
const layers = [
  {
    number: "1",
    label: "Release",
    animal: "Serpent Medicine",
    element: "Earth & Water Elements",
    chakra: "Root & Sacral Chakras",
    image: "/assets/generated/serpent-medicine-transparent.dim_512x512.png",
    accent: "oklch(0.80 0.08 30)",
    short:
      "Shedding emotional layers and reconnecting with the raw truth of the body and voice.",
    body: "The first stage of the journey invites women to release what has been held within the body and voice. Just as the serpent sheds its skin, this phase is about letting go of emotional patterns, stored tension, and identities that no longer serve who you are becoming. Through breath, sound, and somatic exploration, protective layers begin to soften, allowing the body to safely release emotions that may have been carried for years.\n\nHere, women begin to reconnect with their natural voice, raw, honest, and alive.",
  },
  {
    number: "2",
    label: "Embody",
    animal: "Jaguar Medicine",
    element: "Fire Element",
    chakra: "Solar Plexus Chakra",
    image: "/assets/generated/jaguar-medicine-transparent.dim_512x512.png",
    accent: "oklch(0.78 0.12 45)",
    short:
      "Walking forward with courage and bringing one's gifts into the world.",
    body: "Once layers begin to shed, the journey moves into embodiment — the place where true transformation takes root. The jaguar represents courage, instinct, and the ability to walk toward what has been avoided. In this phase, women are invited to face their inner world with honesty, meeting fears, shadows, and suppressed emotions with presence instead of resistance.\n\nThrough this process, power begins to return to the body. What once felt overwhelming becomes integrated, and women start to feel more grounded, clear, and self-trusting.\n\nThis is where strength is not forced — it is remembered.",
  },
  {
    number: "3",
    label: "Regulate",
    animal: "Hummingbird Medicine",
    element: "Air Element",
    chakra: "Heart & Throat Chakras",
    image: "/assets/generated/hummingbird-medicine-transparent.dim_512x512.png",
    accent: "oklch(0.78 0.09 145)",
    short: "Restoring emotional balance and heart-centered presence.",
    body: "As the body becomes safer to inhabit, the next stage is about restoring balance and inner harmony. The hummingbird carries the medicine of the heart — lightness, resilience, and the ability to find sweetness even after long journeys.\n\nIn this phase, women cultivate nervous system regulation, emotional balance, and a deeper connection to their inner rhythm. The voice softens, opens, and becomes more connected to the heart.\n\nA sense of peace, ease, and gentle presence begins to return.",
  },
  {
    number: "4",
    label: "Create",
    animal: "Eagle Medicine",
    element: "Ether Element",
    chakra: "Third Eye & Crown Chakras",
    image: "/assets/generated/eagle-medicine-transparent.dim_512x512.png",
    accent: "oklch(0.80 0.10 72)",
    short: "Awakening higher vision and connecting with purpose.",
    body: "From this place of clarity and inner balance, a new question naturally begins to arise: What am I here to create?\n\nThe eagle represents higher vision and expanded perspective. From this vantage point, women begin to see their lives with greater clarity, truth, and possibility. The voice becomes a tool not only for healing, but for expression, direction, and creation.\n\nWomen reconnect with their gifts, desires, and the life that is waiting to be lived — and begin to move toward it with intention.",
  },
];

// ── Ornament ──────────────────────────────────────────────
function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`divider-ornament ${className}`}>
      <span className="text-primary/60 text-xl select-none">✦</span>
    </div>
  );
}

// ── Section heading ───────────────────────────────────────
function SectionHeading({
  label,
  sub,
  center = true,
}: {
  label: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      className={center ? "text-center" : ""}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
    >
      <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight text-foreground mb-4">
        {label}
      </h2>
      {sub && (
        <p className="font-body text-lg md:text-xl text-muted-foreground italic max-w-xl mx-auto">
          {sub}
        </p>
      )}
    </motion.div>
  );
}

// ── Navbar ────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("#home")}
          data-ocid="nav.link"
          className="font-display text-xl font-medium tracking-wide text-foreground hover:text-primary transition-colors"
        >
          Spiritual Mama
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <button
              type="button"
              key={l.href}
              onClick={() => scrollTo(l.href)}
              data-ocid="nav.link"
              className="font-sans text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </button>
          ))}
          <Button
            size="sm"
            onClick={() => scrollTo("#community")}
            data-ocid="nav.primary_button"
            className="rounded-full px-5 bg-primary/90 hover:bg-primary text-primary-foreground font-sans text-sm tracking-wide"
          >
            Join Waitlist
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-background/95 backdrop-blur-lg border-b border-border px-6 py-4 flex flex-col gap-4"
          >
            {navLinks.map((l) => (
              <button
                type="button"
                key={l.href}
                onClick={() => scrollTo(l.href)}
                data-ocid="nav.link"
                className="font-sans text-base text-left text-foreground hover:text-primary transition-colors"
              >
                {l.label}
              </button>
            ))}
            <Button
              size="sm"
              onClick={() => scrollTo("#community")}
              data-ocid="nav.primary_button"
              className="rounded-full w-full bg-primary/90 hover:bg-primary text-primary-foreground font-sans"
            >
              Join Waitlist
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Hero Section ──────────────────────────────────────────
function HeroSection() {
  const scrollToPathway = () => {
    document.querySelector("#pathway")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-mother-earth-animals.dim_1600x900.jpg')",
        }}
      />
      {/* Warm overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/55 via-foreground/40 to-foreground/65" />
      {/* Soft radial bloom */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,oklch(0.62_0.11_18/0.15),transparent)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans text-sm uppercase tracking-[0.25em] text-primary-foreground/80 mb-6"
        >
          A sacred movement for women
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl md:text-8xl font-light tracking-tight text-primary-foreground mb-6 leading-[1.05]"
        >
          Spiritual
          <br />
          <span className="italic">Mama</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="font-body text-xl md:text-2xl text-primary-foreground/90 max-w-lg mx-auto leading-relaxed mb-10"
        >
          A movement for women reclaiming their voice, their body, and their
          authentic expression.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
        >
          <Button
            onClick={scrollToPathway}
            data-ocid="hero.primary_button"
            className="rounded-full px-10 py-6 text-base font-sans tracking-wide bg-primary-foreground text-foreground hover:bg-primary-foreground/90 shadow-sacred transition-all duration-300 hover:scale-[1.03]"
          >
            Discover the Pathway
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-sans text-xs uppercase tracking-widest text-primary-foreground/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 2,
            ease: "easeInOut",
          }}
          className="w-px h-8 bg-gradient-to-b from-primary-foreground/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}

// ── Bio paragraphs ────────────────────────────────────────
const bioTeaser =
  "Tatiana was born and raised in the Andes of Ecuador, surrounded by the powerful presence of the mountains and the living rhythms of nature. Growing up in a family environment that carried its own challenges, she later felt a deep calling to explore paths of healing, self-discovery, and reconnection.";

const bioExpanded = [
  "As life unfolded through different experiences and relationships, Tatiana began seeking deeper ways to understand herself and the patterns that shape our lives. This search led her to explore different healing traditions and ceremonial spaces, where she gradually rediscovered the profound power of sound and voice.",
  "Through these experiences, she began to reconnect with the healing potential of her own voice and with the natural intelligence that exists both within the human body and in the sounds of the living world — the wind, the animals, the rhythms of the earth. These discoveries awakened a deep curiosity about vibration, expression, and the ways sound can support emotional release, balance, and transformation.",
  "Guided by this discovery, Tatiana continued deepening her path through years of training in somatic bodywork, voice exploration, and sound-based healing practices. She also received initiation within the Andean wisdom tradition of the Q'ero lineage, where she was introduced to teachings that work with the forces of nature and archetypal energies.",
  "Her work today integrates somatic awareness, vocal expression, and grounded spirituality. Through these practices, Tatiana guides women to reconnect with the innate wisdom of their bodies and the transformative power of their own voice. Her approach honors the deep connection between body, sound, and nature, inviting women to experience healing and self-discovery through embodied practice and authentic expression.",
  "Spiritual Mama was born from a deeply personal intention. Coming from a lineage of women who experienced hardship and abuse, Tatiana witnessed how unspoken pain can limit a woman's ability to live fully and claim the life she deserves. Her purpose is to support women in reclaiming their voice, their creative power, and their capacity to shape a life aligned with their truth.",
  "Through community, embodied practices, and shared exploration, she holds spaces where women can remember the strength, wisdom, and healing that already live within them.",
];

// ── About Section ─────────────────────────────────────────
function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="gradient-bg section-padding">
      <div className="max-w-3xl mx-auto">
        {/* Heading */}
        <SectionHeading label="About" />
        <Ornament className="my-8" />

        {/* Subheading */}
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={0.5}
          className="text-center font-body text-base italic text-muted-foreground tracking-wide mb-6"
        >
          Meet Tatiana
        </motion.p>

        {/* Teaser text */}
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={1}
          className="font-body text-lg text-foreground/80 leading-relaxed text-center"
        >
          {bioTeaser}
        </motion.p>

        {/* Expandable content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              key="bio-expanded"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-5 mt-5">
                {bioExpanded.map((para) => (
                  <p
                    key={para.slice(0, 30)}
                    className="font-body text-lg text-foreground/80 leading-relaxed text-center"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle button */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          custom={1.5}
          className="mt-8 text-center"
        >
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            data-ocid="about.toggle"
            className="font-sans text-sm tracking-wide text-primary hover:text-primary/80 transition-colors underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded"
          >
            {expanded ? "Read less ↑" : "Read more about Tatiana ↓"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// ── Layer Card ────────────────────────────────────────────
function LayerCard({
  layer,
  index,
}: {
  layer: (typeof layers)[0];
  index: number;
}) {
  const isEven = index % 2 === 0;
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      custom={index * 0.5}
      className={`flex flex-col ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      } gap-8 md:gap-12 items-center`}
    >
      {/* Image */}
      <div className="flex-shrink-0 w-48 h-48 md:w-64 md:h-64 relative">
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-30"
          style={{ background: layer.accent }}
        />
        <img
          src={layer.image}
          alt={layer.animal}
          className="relative z-10 w-full h-full object-contain drop-shadow-lg"
        />
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="mb-3 flex items-center gap-3">
          <span
            className="font-sans text-xs uppercase tracking-[0.2em] px-3 py-1 rounded-full border text-foreground/60"
            style={{ borderColor: layer.accent, color: layer.accent }}
          >
            {layer.number} — {layer.label}
          </span>
        </div>
        <h3 className="font-display text-3xl md:text-4xl font-light text-foreground mb-2">
          {layer.animal}
        </h3>
        <p className="font-body text-sm italic text-muted-foreground mb-4">
          {layer.element} · {layer.chakra}
        </p>
        <p className="font-body text-lg leading-relaxed text-foreground/80 mb-4">
          {layer.short}
        </p>

        {/* Expandable full description */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              key={`layer-${layer.number}-body`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-4 mb-4">
                {layer.body.split("\n\n").map((para, i) => (
                  <p
                    key={`${layer.number}-para-${i}`}
                    className="font-body text-base leading-relaxed text-foreground/75"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          data-ocid={`pathway.item.${layer.number}.toggle`}
          className="font-sans text-sm tracking-wide text-primary hover:text-primary/80 transition-colors underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded"
        >
          {expanded ? "Read less ↑" : "Read more ↓"}
        </button>
      </div>
    </motion.div>
  );
}

// ── Pathway Section ───────────────────────────────────────
function PathwaySection() {
  return (
    <section id="pathway" className="section-padding bg-background">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="The Embodied Voice Pathway"
          sub="A journey of expression, regulation, and creative awakening"
        />

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
          className="font-body text-lg md:text-xl text-center text-foreground/75 max-w-2xl mx-auto mt-6 leading-relaxed"
        >
          Many women feel disconnected from their voice, their body, and their
          authentic expression. Through somatic vocal exploration, movement, and
          sound practices, this work guides women through a natural unfolding
          process of release, balance, and creative awakening.
        </motion.p>

        {/* Four phase cards */}
        <div className="mt-20 space-y-20 md:space-y-28">
          {layers.map((layer, i) => (
            <LayerCard key={layer.number} layer={layer} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Community / Waitlist Section ──────────────────────────
function CommunitySection() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setStatus("loading");
    setErrorMsg("");
    try {
      await actor.addWaitlistEntry(name, email);
      setStatus("success");
      setName("");
      setEmail("");
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err?.message ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      id="community"
      className="section-padding relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 140% 100% at 50% 100%, oklch(0.88 0.04 145 / 0.3) 0%, oklch(0.97 0.012 75) 60%)",
      }}
    >
      {/* Decorative circles */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-secondary/20 blur-3xl" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <SectionHeading
          label="The Sisterhood Circle"
          sub="A sacred space for women on the path"
        />

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
          className="font-body text-lg md:text-xl text-foreground/75 mt-6 mb-10 leading-relaxed"
        >
          When you complete the Embodied Voice Pathway, you are invited to step
          into our living community — a membership space where women continue to
          grow, share, and support one another. More details coming soon.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={2}
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                data-ocid="community.success_state"
                className="rounded-2xl border border-secondary/60 bg-secondary/20 p-8 text-center"
              >
                <p className="font-display text-3xl text-foreground mb-2">✦</p>
                <p className="font-display text-2xl font-light text-foreground mb-2">
                  Welcome to the circle
                </p>
                <p className="font-body text-lg text-foreground/70">
                  You're on the waitlist. We'll reach out when the doors open.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                ref={formRef}
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-card/70 backdrop-blur-sm rounded-3xl border border-border p-8 shadow-sacred text-left space-y-5"
              >
                <div className="space-y-2">
                  <Label
                    htmlFor="waitlist-name"
                    className="font-sans text-sm tracking-wide text-foreground/70"
                  >
                    Your Name
                  </Label>
                  <Input
                    id="waitlist-name"
                    type="text"
                    placeholder="How shall we call you?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    data-ocid="community.input"
                    className="rounded-xl border-border bg-background/60 font-body text-base h-12 focus:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="waitlist-email"
                    className="font-sans text-sm tracking-wide text-foreground/70"
                  >
                    Your Email
                  </Label>
                  <Input
                    id="waitlist-email"
                    type="email"
                    placeholder="Your sacred inbox"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    data-ocid="community.input"
                    className="rounded-xl border-border bg-background/60 font-body text-base h-12 focus:ring-primary"
                  />
                </div>

                <AnimatePresence>
                  {status === "error" && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      data-ocid="community.error_state"
                      className="font-sans text-sm text-destructive"
                    >
                      {errorMsg}
                    </motion.p>
                  )}
                </AnimatePresence>

                <Button
                  type="submit"
                  disabled={status === "loading" || !actor}
                  data-ocid="community.submit_button"
                  className="w-full rounded-full h-12 font-sans tracking-wide text-base bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:shadow-sacred"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Joining…
                    </>
                  ) : (
                    "Join the Waitlist"
                  )}
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-foreground text-primary-foreground/70 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <p className="font-display text-lg font-light text-primary-foreground/90">
          Spiritual Mama
        </p>
        <p className="font-sans text-sm">
          © {year} Spiritual Mama · All rights reserved
        </p>
        <p className="font-sans text-xs text-primary-foreground/40">
          Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-primary-foreground/70 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ── App ───────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <PathwaySection />
        <CommunitySection />
      </main>
      <Footer />
    </div>
  );
}
