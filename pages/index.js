import Head from "next/head";
import { useState } from "react";
import { Geist } from "next/font/google";
import CircularGallery from "@/components/CircularGallery";
import ElectricBorder from "@/components/ElectricBorder";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const galleryItems = [
  { image: "/TRX.jpg", title: "TRX" },
  { image: "/Wingo.jpg", title: "Wingo" },
  { image: "/Sure.jpg", title: "Sure" },
  { image: "/Baby.jpg", title: "Baby" },
  { image: "/Kal.jpg", title: "Kal" },
  { image: "/win.jpg", title: "Win" },
];

const feedback = [
  {
    text: "The design feels clean, soft, and premium. It gives a professional first impression before launch.",
    name: "Early User",
  },
  {
    text: "The apply box is simple. I can leave my Telegram ID quickly and wait for the official update.",
    name: "TRX Member",
  },
  {
    text: "The image gallery makes the coming-soon page feel active without adding unnecessary clutter.",
    name: "Beta Viewer",
  },
];

const policyItems = [
  "We collect only the Telegram username submitted in the early-access form.",
  "Submitted usernames are used only for TRX Trader launch and access communication.",
  "TRX Trader is not financial advice. Users are responsible for their own trading decisions.",
];

function Icon({ name }) {
  const icons = {
    crown: (
      <>
        <path d="m3.5 7.5 4.2 3.6L12 4l4.3 7.1 4.2-3.6-1.7 11H5.2l-1.7-11Z" />
        <path d="M6.2 21h11.6" />
      </>
    ),
    telegram: (
      <>
        <path d="m21 4-3.4 17-5.2-4.8-3.3 3.2.8-5.4L3 11.5 21 4Z" />
        <path d="m9.9 14 7.6-7.1" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    check: (
      <>
        <path d="m5 12 4 4L19 6" />
      </>
    ),
    lock: (
      <>
        <path d="M7 11V8a5 5 0 0 1 10 0v3" />
        <path d="M6 11h12v10H6V11Z" />
        <path d="M12 15v2" />
      </>
    ),
  };

  return (
    <svg className="svg-icon" viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export default function Home() {
  const [telegramId, setTelegramId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cleanId = telegramId.trim();

    if (!cleanId) {
      setStatus({
        type: "error",
        message: "Please enter your Telegram ID to request early access.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ telegramId: cleanId }),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus({ type: "error", message: data.message });
        return;
      }

      setStatus({ type: "success", message: data.message });
      setTelegramId("");
    } catch {
      setStatus({
        type: "error",
        message: "The request could not be sent right now. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>TRX Trader | Coming Soon</title>
        <meta
          name="description"
          content="TRX Trader official website is coming soon. Submit your Telegram ID for early access."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className={`${geist.className} trx-page`} id="home">
        <section className="coming-hero">
          <div className="soft-grid" aria-hidden="true" />

          <div className="brand-lockup">
            <div className="brand-gem">
              <Icon name="crown" />
            </div>
            <span>TRX Trader</span>
          </div>

          <div className="hero-layout">
            <div className="hero-copy">
              <div className="launch-pill">
                <span className="status-light" />
                Official website coming soon
              </div>
              <h1>Soft premium trading experience launching soon.</h1>
              <p>
                TRX Trader is preparing a clean and professional official
                website. Request early access now and our team will contact you
                on Telegram when the launch opens.
              </p>
              <div className="hero-chips" aria-label="Launch highlights">
                <span>Private access list</span>
                <span>Telegram updates</span>
                <span>Clean UI preview</span>
              </div>
            </div>

            <ElectricBorder color="#79B8FF" speed={0.7} chaos={0.07} borderRadius={30} className="apply-border">
              <form className="apply-card" onSubmit={handleSubmit}>
                <div className="apply-icon">
                  <Icon name="crown" />
                </div>
                <span className="card-kicker">Premium access box</span>
                <h2>Want to buy access?</h2>
                <p>
                  Please enter your Telegram ID. Our team will contact you with
                  official launch details, access availability, and the next
                  steps.
                </p>

                <label htmlFor="telegram-id">Telegram ID</label>
                <div className="input-wrap">
                  <Icon name="telegram" />
                  <input
                    id="telegram-id"
                    name="telegram-id"
                    type="text"
                    value={telegramId}
                    onChange={(event) => setTelegramId(event.target.value)}
                    placeholder="@yourusername"
                    autoComplete="off"
                  />
                </div>

                <button className="apply-btn" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Apply Now"}
                  <Icon name="arrow" />
                </button>

                {status ? (
                  <p className={`form-status ${status.type}`}>{status.message}</p>
                ) : null}
              </form>
            </ElectricBorder>
          </div>

          <div className="gallery-shell">
            <div className="section-mini">
              <span>Image preview</span>
              <h2>Circular Gallery</h2>
            </div>
            <CircularGallery items={galleryItems} />
          </div>
        </section>

        <section className="feedback-section">
          <div className="section-mini centered">
            <span>Feedback</span>
            <h2>Early user reactions</h2>
          </div>
          <div className="feedback-grid">
            {feedback.map((item) => (
              <article className="feedback-card" key={item.name}>
                <div className="quote-mark">&quot;</div>
                <p>{item.text}</p>
                <strong>{item.name}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="policy-section">
          <article className="policy-card">
            <div className="policy-icon">
              <Icon name="lock" />
            </div>
            <div>
              <span>Privacy Policy & Terms</span>
              <h2>Simple, transparent, and launch-ready.</h2>
              <ul>
                {policyItems.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </section>

        <footer className="trx-footer">
          <strong>TRX Trader</strong>
          <span>Official website coming soon.</span>
        </footer>
      </main>
    </>
  );
}
