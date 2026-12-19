import ContactForm from "@/components/ContactForm";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("/contact", "Contact", "Contact Raviranjan Kumar by email or LinkedIn for full-stack roles and project enquiries.");

export default function ContactPage() {
  return <main className="enter-page container-custom min-h-[80vh] pt-32 pb-20"><ContactForm /></main>;
}
