"use client";

import emailjs from "@emailjs/browser";
import { useRef } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { contactData } from "@/data/contactData";
import Navbar from "@/components/layout/Navbar";
import SiteFooter from "@/components/layout/SiteFooter";
import CrosshairRow from "@/components/art/CrosshairRow";
import SunturPixelCanvas from "@/components/art/SunturPixelCanvas";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import { ArrowUpRight } from "@/components/ui/ArrowIcon";

export default function ContactContent() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_uxc1yef",
        "template_vkowc5d",
        form.current,
        "s_ZBlZ3rg_KvIOZAQ"
      )
      .then(
        () => {
          toast.success("Message Sent successfully!", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
          form.current.reset();
        },
        () => {
          toast.error("Ops Message not Sent!", {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
        }
      );
  };

  return (
    <>
      <Navbar />
      <main className="sdev-shell sdev-subpage">
        <CrosshairRow count={4} />

        <header className="sdev-subpage-head">
          <div className="sdev-subpage-head-copy">
            <span className="sdev-section-label">/ DIRECT CHANNEL</span>
            <h1 className="sdev-section-title">Contact</h1>
            <p className="sdev-body">
              Reach out for engineering roles, freelance systems, or collaboration.
            </p>
          </div>
        </header>

        <section className="sdev-contact-grid">
          <div>
            <div className="sdev-contact-info-list">
              {contactData.map((item) => {
                const isEmail = item.text.label.toLowerCase() === "email";
                return (
                  <div key={item.id} className="sdev-contact-info-row">
                    <span className="sdev-sq" aria-hidden="true" />
                    <i
                      className={`${item.iconClass} sdev-contact-icon`}
                      aria-hidden="true"
                    />
                    <div style={{ minWidth: 0 }}>
                      <p className="sdev-contact-label">{item.text.label}</p>
                      {isEmail ? (
                        <a
                          href={`mailto:${item.text.value}`}
                          className="sdev-contact-value sdev-contact-mail-link"
                        >
                          {item.text.value}
                        </a>
                      ) : (
                        <p className="sdev-contact-value">{item.text.value}</p>
                      )}
                    </div>
                    {isEmail && (
                      <CopyEmailButton
                        email={item.text.value}
                        label="Copy"
                        compact
                        className="sdev-contact-copy"
                      />
                    )}
                  </div>
                );
              })}
            </div>
            <SunturPixelCanvas scene="rooftop-twilight" fig="06" compact />
          </div>

          <form ref={form} onSubmit={sendEmail}>
            <div className="sdev-form-group">
              <label htmlFor="contact-name" className="sdev-form-label">
                / Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="sdev-form-input"
                required
              />
            </div>

            <div className="sdev-form-group">
              <label htmlFor="contact-email" className="sdev-form-label">
                / Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="sdev-form-input"
                required
              />
            </div>

            <div className="sdev-form-group">
              <label htmlFor="contact-message" className="sdev-form-label">
                / Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="sdev-form-input"
                rows="6"
                required
              />
            </div>

            <button type="submit" className="sdev-pill sdev-pill--filled">
              Send message <ArrowUpRight />
            </button>
          </form>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
