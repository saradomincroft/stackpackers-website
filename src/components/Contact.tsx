"use client";

const Contact = () => {
  return (
    <section
      id="contact-section"
      className="py-8 w-full overflow-x-hidden"
    >
      {/* SECTION HEADING */}

      <h2
        className="text-3xl md:text-4xl font-normal mb-4 text-center"
        style={{
          color: "var(--brand-yellow)",
          fontFamily: "var(--font-heading)",
          letterSpacing: "0.025em",
        }}
      >
        CONTACT
      </h2>

      {/* CONTACT FORM */}

      <div className="w-[80%] mx-auto">
        <iframe
          title="Contact Form"
          src="https://docs.google.com/forms/d/e/1FAIpQLSc9VuBSZRmA9ejli-KBqIjD3G7ndwZke0Dq3nnnJ9m7C-_Jsw/viewform?embedded=true"
          className="w-full h-[950px] md:h-[800px]"
          style={{
            border: "none",
            borderRadius: "0",
            display: "block",
          }}
          loading="lazy"
        >
          Loading…
        </iframe>
      </div>
    </section>
  );
};

export default Contact;