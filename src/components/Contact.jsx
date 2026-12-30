import {
  AlertCircle,
  Check,
  CheckCircle2,
  Send,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import emailjs from "emailjs-com";

import { getTranslations } from "../i18n";
import { EMAIL, WHATSAPP_URL } from "../lib/socials";
import { createFlight, FLIGHT_MS } from "../lib/flight";
import PlaneFlight from "./PlaneFlight";
import { Button } from "./ui/button";

function Contact({ language }) {
  const t = getTranslations(language);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [flight, setFlight] = useState(null);
  const sendButton = useRef(null);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || EMAIL;

  useEffect(() => {
    if (!message || status === "sending") return undefined;

    const timeout = window.setTimeout(() => {
      setMessage("");
      setStatus("idle");
    }, 6000);

    return () => window.clearTimeout(timeout);
  }, [message, status]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("config");
      setMessage(t.contact.statusConfig);
      return;
    }

    const formData = new FormData(form);
    const name = formData.get("name") || t.contact.defaultName;
    const email = formData.get("email") || "";
    const userMessage = formData.get("message") || "";

    const path = createFlight(sendButton.current);
    // Wait for the plane to leave before reporting the result.
    const departed = new Promise((resolve) => window.setTimeout(resolve, path ? FLIGHT_MS : 0));

    setFlight(path ? { path, returning: false } : null);
    setStatus("sending");
    setMessage("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          message: userMessage,
          reply_to: email,
          to_email: contactEmail,
        },
        publicKey,
      );
      await departed;

      setStatus("success");
      setMessage(t.contact.statusSuccess);
      form.reset();
    } catch (error) {
      console.error("EmailJS error", error);
      await departed;
      // An undelivered message brings the plane back.
      const returnPath = createFlight(sendButton.current);
      setFlight(returnPath ? { path: returnPath, returning: true } : null);
      setStatus("error");
      setMessage(t.contact.statusError);
    }
  };

  return (
    <section
      className="section contact"
      id="contact"
    >
      {message ? (
        <div
          className={`contact-toast contact-toast--${status}`}
          role={status === "error" || status === "config" ? "alert" : "status"}
        >
          <span className="contact-toast__icon">
            {status === "success" ? <CheckCircle2 size={22} /> : <AlertCircle size={22} />}
          </span>
          <div>
            <strong>{status === "success" ? t.contact.toastSuccess : t.contact.toastAttention}</strong>
            <p>{message}</p>
          </div>
          <button type="button" onClick={() => setMessage("")} aria-label={t.contact.toastClose}>
            <X size={18} />
          </button>
        </div>
      ) : null}

      <div className="contact__lead" data-reveal>
        <h2>{t.contact.leadBold}</h2>
        <p>{t.contact.leadText}</p>
        <a className="contact__email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <a className="contact__phone" href={WHATSAPP_URL} target="_blank" rel="noreferrer" dir="ltr">
          WhatsApp {t.contact.phoneLabel}
        </a>
      </div>

      <form className="contact__form" onSubmit={handleSubmit} data-reveal>
        <label>
          <span>{t.contact.placeholderName}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>{t.contact.placeholderEmail}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>{t.contact.placeholderMessage}</span>
          <textarea name="message" rows="4" required></textarea>
        </label>

        <Button ref={sendButton} type="submit" className="contact__send" data-status={status} disabled={status === "sending"}>
          {status === "success" ? <Check size={18} aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
          {status === "sending" ? t.contact.sending : t.contact.button}
        </Button>
      </form>
      {flight ? <PlaneFlight key={String(flight.returning)} {...flight} onDone={() => setFlight(null)} /> : null}
    </section>
  );
}

export default Contact;
