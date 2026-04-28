import { useState, type FormEvent } from "react";
import s from "./Contact.module.css";

const FORMSPREE_ID = (import.meta.env.VITE_FORMSPREE_ID as string | undefined) ?? "";

async function submitForm(form: HTMLFormElement) {
  if (!FORMSPREE_ID) {
    const data = Object.fromEntries(new FormData(form).entries());
    // eslint-disable-next-line no-console
    console.info("[Velour Contact — dev]", data);
    await new Promise((r) => setTimeout(r, 600));
    return true;
  }
  const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" },
  });
  return res.ok;
}

interface FormState {
  status: "idle" | "submitting" | "ok" | "error";
}

function useContactForm() {
  const [state, setState] = useState<FormState>({ status: "idle" });
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "submitting" });
    const ok = await submitForm(e.currentTarget);
    setState({ status: ok ? "ok" : "error" });
    if (ok) e.currentTarget.reset();
  }
  return { state, onSubmit };
}

export default function Contact() {
  const enquire = useContactForm();
  const press = useContactForm();

  return (
    <div className={s.page}>
      {/* ── Intro ──────────────────────────────────────────── */}
      <section className={s.intro}>
        <div className={s.introBg} aria-hidden="true" />
        <div className={s.introHorizon} aria-hidden="true" />

        <div className={s.introTop}>
          <span className={s.introTopLabel}>07 — Contact</span>
          <span className={s.introTopLabel}>Maison Velour</span>
        </div>

        <div className={s.introBottom}>
          <p className={s.eyebrow}>We answer by hand.</p>
          <h1 className={s.title}>
            Write<br />
            to <em>us</em>.
          </h1>
        </div>
      </section>

      {/* ── Body ───────────────────────────────────────────── */}
      <div className={s.body}>
        {/* Left: editorial statement + house info */}
        <div className={s.left}>
          <p className={s.leftStatement}>
            Every enquiry is read by a <em>real person</em> and replied to
            within two working days.
          </p>

          <div className={s.leftInfo}>
            <div className={s.leftInfoItem}>
              <span className={s.leftInfoLabel}>Atelier</span>
              <span className={s.leftInfoValue}>Paris &amp; Grasse, France</span>
            </div>
            <div className={s.leftRule} />
            <div className={s.leftInfoItem}>
              <span className={s.leftInfoLabel}>Response time</span>
              <span className={s.leftInfoValue}>Two working days</span>
            </div>
            <div className={s.leftRule} />
            <div className={s.leftInfoItem}>
              <span className={s.leftInfoLabel}>Appointments</span>
              <span className={s.leftInfoValue}>By arrangement only</span>
            </div>
          </div>
        </div>

        {/* Right: forms */}
        <div className={s.right}>
          <form className={s.formSection} onSubmit={enquire.onSubmit} noValidate>
            <h2 className={s.formTitle}>General enquiries</h2>
            <p className={s.formIntro}>
              Private appointments, layering consultations, and refill requests.
            </p>

            <div className={s.field}>
              <label className={s.formLabel} htmlFor="enq-name">Name</label>
              <input id="enq-name" name="name" required className={s.input} autoComplete="name" />
            </div>
            <div className={s.field}>
              <label className={s.formLabel} htmlFor="enq-email">Email</label>
              <input id="enq-email" type="email" name="email" required className={s.input} autoComplete="email" />
            </div>
            <div className={s.field}>
              <label className={s.formLabel} htmlFor="enq-msg">Message</label>
              <textarea id="enq-msg" name="message" required className={s.textarea} />
            </div>

            {enquire.state.status === "ok" ? (
              <p className={s.confirmation}>
                Thank you. A real person will reply within two working days.
              </p>
            ) : (
              <button
                type="submit"
                className={s.submit}
                disabled={enquire.state.status === "submitting"}
              >
                <span>
                  {enquire.state.status === "submitting" ? "Sending…" : "Send enquiry →"}
                </span>
              </button>
            )}
            {enquire.state.status === "error" && (
              <p className={s.confirmation}>Something went wrong. Please try again.</p>
            )}
          </form>

          <form className={s.formSection} onSubmit={press.onSubmit} noValidate>
            <h2 className={s.formTitle}>Press &amp; partnerships</h2>
            <p className={s.formIntro}>
              Editorial features, samples, and stocking enquiries.
            </p>

            <div className={s.field}>
              <label className={s.formLabel} htmlFor="press-name">Name &amp; title</label>
              <input id="press-name" name="name" required className={s.input} />
            </div>
            <div className={s.field}>
              <label className={s.formLabel} htmlFor="press-org">Publication / company</label>
              <input id="press-org" name="organisation" required className={s.input} />
            </div>
            <div className={s.field}>
              <label className={s.formLabel} htmlFor="press-email">Email</label>
              <input id="press-email" type="email" name="email" required className={s.input} autoComplete="email" />
            </div>
            <div className={s.field}>
              <label className={s.formLabel} htmlFor="press-msg">Brief</label>
              <textarea id="press-msg" name="message" required className={s.textarea} />
            </div>

            {press.state.status === "ok" ? (
              <p className={s.confirmation}>Received. We will be in touch.</p>
            ) : (
              <button
                type="submit"
                className={s.submit}
                disabled={press.state.status === "submitting"}
              >
                <span>
                  {press.state.status === "submitting" ? "Sending…" : "Send brief →"}
                </span>
              </button>
            )}
            {press.state.status === "error" && (
              <p className={s.confirmation}>Something went wrong. Please try again.</p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
