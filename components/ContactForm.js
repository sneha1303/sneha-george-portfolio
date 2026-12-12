
"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();

    const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const enquiryTemplate = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const autoReplyTemplate =
      process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;
    const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!service || !enquiryTemplate || !autoReplyTemplate || !key) {
      setStatus(
        "The contact form is being configured. Please use WhatsApp or email for now."
      );
      return;
    }

    setSending(true);
    setStatus("");

    const templateParams = {
      from_name: form.name,
      reply_to: form.email,
      message: form.message
    };

    try {
      // 1. Send enquiry notification to Sneha
      await emailjs.send(
        service,
        enquiryTemplate,
        templateParams,
        key
      );

      // Clear the form once the enquiry notification is received
      setForm({
        name: "",
        email: "",
        message: ""
      });

      // 2. Send automatic acknowledgement to the visitor
      try {
        await emailjs.send(
          service,
          autoReplyTemplate,
          templateParams,
          key
        );

        setStatus(
          "Thank you! Your enquiry has been received. A confirmation email has been sent to you."
        );
      } catch (autoReplyError) {
        console.error("Auto-reply failed:", autoReplyError);

        setStatus(
          "Thank you! Your enquiry has been received. However, we couldn't send the confirmation email."
        );
      }

    } catch (err) {
      console.error("Enquiry submission failed:", err);

      setStatus(
        "Sorry, your enquiry could not be sent. Please try again or contact me directly."
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <span className="form-label">START A CONVERSATION</span>

      <label>
        Name
        <input
          required
          maxLength={100}
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          placeholder="Your name"
        />
      </label>

      <label>
        Email
        <input
          required
          type="email"
          maxLength={150}
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          placeholder="you@example.com"
        />
      </label>

      <label>
        What would you like to build?
        <textarea
          required
          maxLength={4000}
          rows={5}
          value={form.message}
          onChange={(e) =>
            setForm({ ...form, message: e.target.value })
          }
          placeholder="Tell me a little about your project..."
        />
      </label>

      <button
        className="button button-primary"
        type="submit"
        disabled={sending}
      >
        {sending ? "Sending..." : "Send enquiry"}
        <ArrowUpRight size={17} />
      </button>

      {status && (
        <p
          className={`form-status ${
            status.startsWith("Sorry") ? "error" : ""
          }`}
          role="status"
        >
          {status}
        </p>
      )}

      <small>
        Your details are used only to respond to your enquiry.
      </small>
    </form>
  );
}
