import { contact, contactWhatsAppHref } from "../../data/portfolio";
import { useReveal } from "../../hooks/use-reveal";
import { contactSectionContent } from "./contact-section.content";

export function useContactSection() {
  const sectionRef = useReveal<HTMLElement>();

  return {
    sectionRef,
    contact,
    whatsappHref: contactWhatsAppHref,
    content: contactSectionContent,
  };
}
