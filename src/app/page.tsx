 "use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    const data = new FormData(e.currentTarget);
    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setMessage("Thank you for your message. I will get back to you soon!");
      e.currentTarget.reset();
    } catch {
      setMessage("Something went wrong. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <a
            href="#hero"
            className="text-sm font-semibold tracking-tight text-slate-900"
          >
            Ajaydeep Kaur
          </a>
          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-600 md:flex">
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="pb-12">
        {/* Hero */}
        <section
          id="hero"
          className="border-b border-sky-100/70 bg-gradient-to-br from-sky-50/80 via-white/90 to-emerald-50/80"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 md:px-6 lg:flex-row lg:items-center">
            {/* Text side */}
            <div className="space-y-7 text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-100 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                4th Year MBBS · Future Physician
              </div>
              <div>
                <h1 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.7rem]">
                  Bringing science and empathy
                  <span className="block text-emerald-600">
                    together in patient care.
                  </span>
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-slate-700 sm:text-[0.95rem]">
                  I&apos;m Ajaydeep Kaur, a 4th year MBBS student passionate about
                  clinical medicine, patient communication, and health education.
                  This space documents my journey in medicine and aims to gently
                  bust common health myths with evidence-informed facts.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="btn-primary text-sm sm:text-base"
                >
                  Contact Me
                </a>
                <a
                  href="#blog"
                  className="btn-secondary text-sm sm:text-base"
                >
                  Read Myth-Busting Blog
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3 sm:text-sm">
                <div className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm ring-1 ring-sky-100">
                  <p className="font-semibold text-slate-900">Clinical Rotations</p>
                  <p className="text-slate-600">Medicine · Surgery · Pediatrics</p>
                </div>
                <div className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm ring-1 ring-emerald-100">
                  <p className="font-semibold text-slate-900">Focus Areas</p>
                  <p className="text-slate-600">Patient-centered care &amp; ethics</p>
                </div>
                <div className="rounded-2xl bg-white/80 px-4 py-3 shadow-sm ring-1 ring-sky-100 hidden sm:block">
                  <p className="font-semibold text-slate-900">Myth-Busting</p>
                  <p className="text-slate-600">Accessible, trustworthy health content</p>
                </div>
              </div>
            </div>

            {/* Image side */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative h-56 w-56 overflow-hidden rounded-3xl bg-gradient-to-br from-sky-100 to-emerald-100 shadow-xl ring-1 ring-white/70 sm:h-64 sm:w-64">
                <img
                  src="https://images.unsplash.com/photo-1584466977773-e625c37cdd50?auto=format&fit=crop&w=900&q=80"
                  alt="Medical student in a clinical environment"
                  loading="eager"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-5 left-1/2 w-[82%] -translate-x-1/2 rounded-2xl bg-white/95 px-4 py-3 text-xs shadow-xl shadow-sky-100/70 ring-1 ring-sky-100 sm:text-[0.8rem]">
                <p className="mb-1.5 font-semibold text-slate-900">
                  Calm, science-backed explanations.
                </p>
                <p className="text-slate-600">
                  No fear, no jargon — just honest conversations about health.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about">
          <h2 className="section-title">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              ℹ
            </span>
            About Me
          </h2>
          <div className="clay-card about text-sm sm:text-base text-slate-700">
            <p>
              I am a 4th-year MBBS student with a deep commitment to medicine and
              patient-centered care. My journey in healthcare began with a desire
              to make a meaningful difference in people&apos;s lives through
              clinical excellence and empathy.
            </p>
            <p>
              My interests span clinical practice, healthcare quality improvement,
              and medical research. I believe in the importance of continuous
              learning and staying updated with evidence-based medicine to provide
              the best possible care to my future patients.
            </p>
            <p>
              My goal is to become a compassionate and skilled doctor who not only
              treats illness but also supports patients and their families through
              their healthcare journey, with clear communication and thoughtful
              education.
            </p>
          </div>
        </section>

        {/* Education */}
        <section id="education">
          <h2 className="section-title">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              🎓
            </span>
            Education
          </h2>
          <div className="clay-card">
            <ul className="info-list">
              <li>
                <div className="icon-wrap">
                  <span className="text-lg">MB</span>
                </div>
                <div>
                  <strong>MBBS (Bachelor of Medicine, Bachelor of Surgery)</strong>
                  <span className="block text-slate-700 text-sm">
                    4th Year · [University / Medical College Name]
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Clinical Experience */}
        <section id="experience">
          <h2 className="section-title">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              🏥
            </span>
            Clinical Experience &amp; Training
          </h2>
          <div className="clay-card">
            <ul className="info-list">
              <li>
                <div className="icon-wrap">
                  <span className="text-lg">H</span>
                </div>
                <div>
                  <strong>Hospital Rotations &amp; Clinical Postings</strong>
                  <span className="block text-slate-600 text-sm">
                    Rotations across Medicine, Surgery, Pediatrics, Obstetrics &amp;
                    Gynaecology, and other core departments with hands-on exposure
                    to history-taking, physical examination, and basic procedures.
                  </span>
                </div>
              </li>
              <li>
                <div className="icon-wrap">
                  <span className="text-lg">✓</span>
                </div>
                <div>
                  <strong>Skills Gained</strong>
                  <span className="block text-slate-600 text-sm">
                    Clinical documentation, case presentations, teamwork in
                    multidisciplinary settings, and familiarity with hospital
                    protocols and patient safety practices.
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <h2 className="section-title">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              ⚕
            </span>
            Skills
          </h2>
          <div className="skills-grid">
            <div className="skill-tag">
              Clinical Skills
            </div>
            <div className="skill-tag">
              Medical Knowledge
            </div>
            <div className="skill-tag">
              Patient Communication
            </div>
            <div className="skill-tag">
              Research &amp; Documentation
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section id="achievements">
          <h2 className="section-title">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              ⭐
            </span>
            Achievements &amp; Certifications
          </h2>
          <div className="achievements-grid">
            <div className="achievement-item">
              <div className="icon-wrap">
                <span className="text-lg">W</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-900">
                  Medical Workshops
                </h4>
                <p className="text-sm text-slate-600">
                  Participated in workshops on Basic Life Support, clinical
                  examination skills, and medical ethics.
                </p>
              </div>
            </div>
            <div className="achievement-item">
              <div className="icon-wrap">
                <span className="text-lg">C</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-900">Conferences</h4>
                <p className="text-sm text-slate-600">
                  Attended medical conferences and CME programs to stay updated
                  with evolving clinical guidelines and best practices.
                </p>
              </div>
            </div>
            <div className="achievement-item">
              <div className="icon-wrap">
                <span className="text-lg">✓</span>
              </div>
              <div>
                <h4 className="font-medium text-slate-900">Certifications</h4>
                <p className="text-sm text-slate-600">
                  Add certifications such as BLS, research methodology courses, or
                  public health modules here.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Myth-busting Blog */}
        <section id="blog">
          <h2 className="section-title">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              📚
            </span>
            Myth-Busting Blog
          </h2>
          <p className="blog-section-intro text-sm sm:text-base">
            Short, evidence-informed posts to gently correct common health myths
            and share practical facts. Organised by theme so readers can easily
            explore topics they care about.
          </p>

          <div className="blog-categories">
            {/* General Health */}
            <article className="blog-category">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="category-title">General Health &amp; Fever</h3>
                <span className="category-tag text-xs">For Patients &amp; Families</span>
              </div>
              <div className="myth-grid">
                <div className="myth-fact-card">
                  <img
                    className="myth-image"
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
                    alt="Doctor checking a patient's temperature"
                    loading="lazy"
                  />
                  <div className="myth-fact-content">
                    <div className="post-meta">General Health · Fever</div>
                    <span className="myth-label">Myth</span>
                    <p className="myth-text">
                      “Every fever must be brought down to normal quickly or it will cause
                      brain damage.”
                    </p>
                    <span className="fact-label">Fact</span>
                    <p className="fact-text">
                      Most mild to moderate fevers are the body&apos;s natural response to
                      infection and are not harmful. The underlying cause, associated
                      symptoms, and hydration are far more important.
                    </p>
                  </div>
                </div>

                <div className="myth-fact-card">
                  <img
                    className="myth-image"
                    src="https://images.unsplash.com/photo-1584466977773-e625c37cdd50?auto=format&fit=crop&w=900&q=80"
                    alt="Person resting with water for hydration"
                    loading="lazy"
                  />
                  <div className="myth-fact-content">
                    <div className="post-meta">General Health · Immunity</div>
                    <span className="myth-label">Myth</span>
                    <p className="myth-text">
                      “High-dose vitamins will ‘boost’ immunity overnight.”
                    </p>
                    <span className="fact-label">Fact</span>
                    <p className="fact-text">
                      There is no magic pill for immunity. Balanced nutrition, sleep,
                      vaccination, and movement matter more than excessive supplements.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Nutrition */}
            <article className="blog-category">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="category-title">Nutrition &amp; Weight</h3>
                <span className="category-tag text-xs">Lifestyle &amp; Diet</span>
              </div>
              <div className="myth-grid">
                <div className="myth-fact-card">
                  <img
                    className="myth-image"
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                    alt="Balanced plate of healthy food"
                    loading="lazy"
                  />
                  <div className="myth-fact-content">
                    <div className="post-meta">Nutrition · Carbohydrates</div>
                    <span className="myth-label">Myth</span>
                    <p className="myth-text">
                      “All carbohydrates are bad and should be completely avoided.”
                    </p>
                    <span className="fact-label">Fact</span>
                    <p className="fact-text">
                      Complex carbohydrates such as whole grains, fruits, and vegetables
                      are an important energy source. Quality and portion size matter
                      more than removal.
                    </p>
                  </div>
                </div>

                <div className="myth-fact-card">
                  <img
                    className="myth-image"
                    src="https://images.unsplash.com/photo-1535916707207-35f97e715e1b?auto=format&fit=crop&w=900&q=80"
                    alt="Person measuring waist circumference"
                    loading="lazy"
                  />
                  <div className="myth-fact-content">
                    <div className="post-meta">Nutrition · Weight Loss</div>
                    <span className="myth-label">Myth</span>
                    <p className="myth-text">
                      “Crash diets are a quick and safe way to lose weight.”
                    </p>
                    <span className="fact-label">Fact</span>
                    <p className="fact-text">
                      Very restrictive diets can cause nutrient deficiencies and rapid
                      weight regain. Slow, sustainable changes guided by professionals
                      are safer and more effective.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Mental Health */}
            <article className="blog-category">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="category-title">Mental Health</h3>
                <span className="category-tag text-xs">Mind &amp; Well-being</span>
              </div>
              <div className="myth-grid">
                <div className="myth-fact-card">
                  <img
                    className="myth-image"
                    src="https://images.unsplash.com/photo-1511295742362-92c96b1d13a8?auto=format&fit=crop&w=900&q=80"
                    alt="Person in conversation with a mental health professional"
                    loading="lazy"
                  />
                  <div className="myth-fact-content">
                    <div className="post-meta">Mental Health · Therapy</div>
                    <span className="myth-label">Myth</span>
                    <p className="myth-text">
                      “Seeing a psychiatrist or psychologist means I am ‘weak’.”
                    </p>
                    <span className="fact-label">Fact</span>
                    <p className="fact-text">
                      Seeking help for mental health concerns is a sign of insight and
                      strength. Mental health conditions are medical issues, not
                      personal failures.
                    </p>
                  </div>
                </div>

                <div className="myth-fact-card">
                  <img
                    className="myth-image"
                    src="https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?auto=format&fit=crop&w=900&q=80"
                    alt="Calm person practicing relaxation"
                    loading="lazy"
                  />
                  <div className="myth-fact-content">
                    <div className="post-meta">Mental Health · Stress</div>
                    <span className="myth-label">Myth</span>
                    <p className="myth-text">
                      “Stress is always bad and should be eliminated completely.”
                    </p>
                    <span className="fact-label">Fact</span>
                    <p className="fact-text">
                      Some stress is normal and can be motivating. The concern is
                      chronic or overwhelming stress—where coping strategies or
                      professional support are important.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <h2 className="section-title">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              ✉
            </span>
            Contact
          </h2>
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="space-y-4">
              <a
                href="mailto:ajaydeep.kaur@example.com"
                className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-3 text-sm text-slate-700 shadow-md shadow-sky-100/70 ring-1 ring-white/80 hover:bg-white transition"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-sm">
                  @
                </span>
                ajaydeep.kaur@example.com
              </a>
              <a
                href="https://linkedin.com/in/ajaydeepkaur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl bg-white/70 px-4 py-3 text-sm text-slate-700 shadow-md shadow-sky-100/70 ring-1 ring-white/80 hover:bg-white transition"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-100 text-sky-700 text-sm">
                  in
                </span>
                LinkedIn
              </a>
            </div>

            <div className="clay-card">
              <form
                onSubmit={handleSubmit}
                className="space-y-4 text-sm sm:text-base"
              >
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-submit disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
                {message && (
                  <p className="mt-2 text-xs text-slate-600">{message}</p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="text-center text-xs text-slate-500 py-6">
        <p>
          &copy; {new Date().getFullYear()} Ajaydeep Kaur. All rights reserved.
        </p>
        <p className="mt-2">
          <a href="#hero" className="text-emerald-600 hover:underline">
            Back to top
          </a>
        </p>
      </footer>
    </>
  );
}
