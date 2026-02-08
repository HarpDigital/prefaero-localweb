export default function PrivacyPage() {
  return (
    <section className="bg-background pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-serif text-4xl font-bold text-foreground">Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: February 2026</p>

        <div className="mt-12 flex flex-col gap-8">
          {[
            {
              title: "Information We Collect",
              content:
                "We collect information you provide when creating an account, submitting charter enquiries, and communicating through our platform. This includes your name, email, phone number, and travel details.",
            },
            {
              title: "How We Use Your Information",
              content:
                "Your information is used to facilitate charter quote requests, connect you with operators, process payments, and improve our platform. We do not sell your personal data to third parties.",
            },
            {
              title: "Data Sharing",
              content:
                "Your travel enquiry details are shared only with operators who are quoting on your specific request. We may share data with payment processors and service providers necessary to operate the platform.",
            },
            {
              title: "Data Security",
              content:
                "We implement industry-standard security measures including encryption, secure data storage, and access controls to protect your personal information.",
            },
            {
              title: "Your Rights",
              content:
                "Under GDPR and UK data protection law, you have the right to access, correct, delete, and port your personal data. Contact us at privacy@prefaero.com to exercise these rights.",
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="font-serif text-xl font-semibold text-foreground">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
