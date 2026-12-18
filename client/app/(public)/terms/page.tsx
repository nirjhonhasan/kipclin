import { LegalPage, type LegalSection } from "@/components/legal-page"

export const metadata = { title: "Terms & Conditions | KipClin" }

const sections: LegalSection[] = [
  {
    title: "Using KipClin",
    text: "By creating an account or requesting a pickup, you agree to these terms. Please give correct information and keep your password private. You are responsible for what happens in your account.",
  },
  {
    title: "Accepted waste",
    text: "We collect only the waste categories shown on our website, and only in the service areas we list. Please do not give us dangerous or illegal waste. We may refuse or cancel a request if the waste does not match what you described.",
  },
  {
    title: "How a request works",
    text: "Each request follows these steps:",
    points: [
      "You send a request with the waste, the estimated weight and your pickup details.",
      "An admin approves it and gives it to an operator, or rejects it with a reason.",
      "The operator confirms the date and time slot, then collects and weighs the waste.",
      "You pay the final fee online. After that, the waste is sorted and recycled.",
    ],
  },
  {
    title: "Prices and fees",
    text: "Each category has a price per kg. Your estimated fee uses the weight you enter. Your final fee uses the real weight that the operator measures at pickup. The price is saved on your request, so a later price change does not change it.",
  },
  {
    title: "Payment",
    text: "You pay the final fee online through SSLCommerz after your waste is collected. A request is marked paid only after the payment is checked by our server. If a payment fails or is cancelled, you can try again.",
  },
  {
    title: "Cancelling a request",
    text: "You can cancel your request yourself only until the admin approves it. After approval, you cannot cancel it on the website. If you still need to cancel, contact us: the assigned operator or the admin can cancel it until the waste is collected. After collection, a request cannot be cancelled. An admin can also reject a request, and you will see the reason.",
  },
  {
    title: "Recycling results",
    text: "After collection, the operator records how much of your waste could be recycled and how much could not. These numbers are shown on your request. We do our best, but we cannot promise that all waste can be recycled.",
  },
  {
    title: "Our responsibility",
    text: "We work to keep KipClin available and correct, but we cannot promise it will never have a problem. We are not responsible for loss that comes from wrong information in a request or from a service we do not control.",
  },
  {
    title: "Changes and contact",
    text: "We may change these terms from time to time. We will update the date on top of this page. If you have a question, write to support@kipclin.com.",
  },
]

// The Terms & Conditions page (PUB-08)
export default function TermsPage() {
  return (
    <LegalPage
      label="Terms & Conditions"
      title="Simple and fair terms"
      text="Please read these rules before you use KipClin. They explain how requests, prices and payments work."
      updated="18 December 2026"
      sections={sections}
    />
  )
}
