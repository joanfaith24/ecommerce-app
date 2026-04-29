
function Privacy() {
  return (
    <main style={{ paddingTop: "120px" }}>
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl tracking-widests font-light text-center mb-12" style={{ color: "#8B6914" }}>
          PRIVACY POLICY
        </h1>
        <div className="space-y-8 text-sm text-gray-500 leading-relaxed">
          {[
            { title: "Information We Collect", content: "We collect information you provide directly to us, such as your name, email address, phone number, and delivery address when you place an order or create an account." },
            { title: "How We Use Your Information", content: "We use the information we collect to process your orders, send you order confirmations, provide customer support, and send you marketing communications (with your consent)." },
            { title: "Information Sharing", content: "We do not sell, trade, or otherwise transfer your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website and conducting our business." },
            { title: "Data Security", content: "We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction." },
            { title: "Cookies", content: "We use cookies to enhance your experience on our website. You can choose to disable cookies through your browser settings." },
            { title: "Contact Us", content: "If you have any questions about this Privacy Policy, please contact us at info@casadeflowers.ph or call us at +63 2 8123 4567." },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="text-xs tracking-widest font-bold mb-3" style={{ color: "#8B6914" }}>
                {section.title.toUpperCase()}
              </h2>
              <p>{section.content}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Privacy;
