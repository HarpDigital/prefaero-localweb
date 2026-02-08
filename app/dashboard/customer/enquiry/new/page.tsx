import { EnquiryForm } from "@/components/enquiry-form"

export default function NewEnquiryPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">
          New Charter Enquiry
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Fill in your flight details below. Your enquiry will be sent to relevant
          licensed operators who will compete to offer you the best quote.
        </p>
      </div>

      <div className="max-w-2xl">
        <EnquiryForm variant="page" />
      </div>
    </div>
  )
}
