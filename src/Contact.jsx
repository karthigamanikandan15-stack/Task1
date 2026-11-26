
import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(
      "karthigamanikandan15@gmail.com"
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <section className="section contact-section">
      <div className="container contact-box">

        <span className="eyebrow">Let's Connect</span>

        <h2>Open to AEM & Full Stack Opportunities</h2>

        <p>
          Looking for an experienced AEM 6.5 & React Full Stack
          Developer? Reach out directly via email or phone.
        </p>

        <div className="contact-actions">

          <a
            href="mailto:karthigamanikandan15@gmail.com"
            className="btn btn-primary"
          >
            karthigamanikandan15@gmail.com
          </a>

          <button
            onClick={copyEmail}
            className="btn btn-outline-light"
          >
            {copied ? "✓ Email Copied!" : "Copy Email"}
          </button>

          <a
            href="tel:+919342746656"
            className="btn btn-outline-light"
          >
            📞 +91 9342746656
          </a>

        </div>
      </div>
    </section>
  );
}

export default Contact;
