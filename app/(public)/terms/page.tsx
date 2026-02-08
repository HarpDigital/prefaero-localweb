export default function TermsPage() {
  return (
    <section className="bg-background pb-24 pt-32">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="font-serif text-4xl font-bold text-foreground">Terms of Service</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: February 2026</p>

        <div className="mt-12 flex flex-col gap-8">
          {[
            {
              title: "1. Platform Role",
              content:
                "PrefAero Limited operates a quotation and comparison platform connecting customers with independently licensed aircraft operators. PrefAero does not operate aircraft, hold an Air Operator Certificate, or act as an aircraft operator in any capacity.",
            },
            {
              title: "2. User Accounts",
              content:
                "Users must register for an account to submit enquiries or receive quotes. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.",
            },
            {
              title: "3. Enquiries and Quotes",
              content:
                "Submitting an enquiry does not constitute a booking or a commitment. Quotes provided by operators are offers subject to availability and the operator's own terms and conditions.",
            },
            {
              title: "4. Operator Responsibility",
              content:
                "All flights are operated by independently licensed operators who are solely responsible for flight operations, safety, and regulatory compliance. PrefAero verifies operator credentials but does not guarantee or warrant any operator's services.",
            },
            {
              title: "5. Payments",
              content:
                "Payments made through the platform are processed securely and held until flight confirmation. Refund policies are governed by the individual operator's terms of carriage.",
            },
            {
              title: "6. Privacy",
              content:
                "Your personal data is processed in accordance with our Privacy Policy. Travel details are shared only with operators quoting on your specific enquiry.",
            },
            {
              title: "7. Limitation of Liability",
              content:
                "PrefAero's liability is limited to the platform services provided. We are not liable for any operator's performance, flight delays, cancellations, or any incidents during flight operations.",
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
