import ContactForm from "@/components/ContactForm";
import { Mail, Linkedin, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Contact",
  description: "Contact Sneha George about website development, full-stack applications, maintenance and digital projects."
};

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "ADD_YOUR_EMAIL";
const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "91XXXXXXXXXX";
const linkedin = process.env.NEXT_PUBLIC_LINKEDIN_URL || "ADD_YOUR_LINKEDIN_URL";

export default function ContactPage() {
  return <main className="page-main">
    <section className="page-hero wrap"><span className="eyebrow">CONTACT / START A CONVERSATION</span><h1>Let’s build<br/><em>something good.</em></h1><p className="intro">Have a website to create, an application to improve or an idea you’d like to explore? Tell me a little about it.</p></section>
    <section className="section wrap contact-layout">
      <div className="contact-details"><span className="eyebrow">GET IN TOUCH</span><h2>Good projects<br/>start with a <em>hello.</em></h2><p>Share a few details about what you’re planning. I’ll get back to you as soon as I can.</p>
        <a href={`mailto:${email}`}><Mail/> {email}</a>
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer"><MessageCircle/> WhatsApp chat</a>
        <a href={linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn</a>
      </div>
      <ContactForm />
    </section>
  </main>;
}
