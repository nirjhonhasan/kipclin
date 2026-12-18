import { LegalPage, type LegalSection } from "@/components/legal-page"

export const metadata = { title: "Privacy Policy | KipClin" }

const sections: LegalSection[] = [
  {
    title: "What we collect",
    text: "We collect only what we need to collect your waste and run your account.",
    points: [
      "Your name, email address and phone number.",
      "Your pickup address, the waste you want us to collect and your notes.",
      "Photos you upload, such as your profile photo or a photo of the waste.",
      "Your requests, their status and your payment records.",
    ],
  },
  {
    title: "How we use it",
    text: "We use your information to:",
    points: [
      "Create your account and let you log in.",
      "Approve, schedule and collect your requests.",
      "Calculate your fee and show your payment history.",
      "Send you notifications inside the website about your requests.",
    ],
  },
  {
    title: "Who can see your data",
    text: "Customers see only their own requests and payments. The operator assigned to your request sees the pickup details they need to collect the waste. Admins can see all requests so they can manage the service. We do not sell your data.",
  },
  {
    title: "Payments",
    text: "Payments are made on the page of our payment partner, SSLCommerz. We never see or store your card or bank details. We only save the result of the payment, such as the amount, the date and the transaction number.",
  },
  {
    title: "Other services we use",
    text: "To run KipClin we use a few trusted services. They receive only what they need to do their job.",
    points: [
      "Google, if you choose to log in with Google.",
      "An image hosting service, to store the photos you upload.",
      "Google Gemini, if you ask a question to the recycling assistant. Do not write private details in the chat.",
    ],
  },
  {
    title: "Keeping your data safe",
    text: "Your password is stored in a hashed form, so nobody can read it. Every private page and every private request is checked for your role. Even so, no website is perfectly safe, so please keep your password private.",
  },
  {
    title: "Your choices",
    text: "You can see and change your name, phone number and photo on your profile page at any time. Your email cannot be changed. To ask us to correct or delete your account, write to us at the address below.",
  },
  {
    title: "Contact us",
    text: "If you have a question about this policy, write to support@kipclin.com. If we change this policy, we will update the date on top of this page.",
  },
]

// The Privacy Policy page (PUB-08)
export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      label="Privacy Policy"
      title="Your privacy matters"
      text="This page explains what information KipClin collects, why we collect it and how we protect it."
      updated="18 December 2026"
      sections={sections}
    />
  )
}
