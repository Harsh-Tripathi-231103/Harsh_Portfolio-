import Link from "next/link";

import { ContactForm } from "@/components/contact-form";
import { InstructionBanner } from "@/components/instruction-banner";
import { SectionHeading } from "@/components/section-heading";
import { getContactContent, getSiteConfig } from "@/lib/content";

export default function ContactPage() {
  const contact = getContactContent();
  const site = getSiteConfig();

  return (
    <div className="space-y-8">
      <InstructionBanner />
      <SectionHeading kicker="Contact" title="Let's build something thoughtful" description={contact.intro} />

      <div className="grid gap-6 lg:grid-cols-5">
        <aside className="rounded-card border bg-card p-5 lg:col-span-2">
          <p className="text-sm text-foreground/75">Email</p>
          <Link href={`mailto:${site.email}`} className="text-lg font-medium text-accent">
            {site.email}
          </Link>

          {contact.socialLinks.length ? (
            <div className="mt-6 space-y-2">
              <p className="text-sm text-foreground/75">Social</p>
              {contact.socialLinks.map((link) => (
                <Link key={link.href} href={link.href} target="_blank" className="block text-sm hover:text-accent">
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
        </aside>

        <div className="rounded-card border bg-card p-5 lg:col-span-3">
          <ContactForm labels={contact.formLabels} successMessage={contact.successMessage} />
        </div>
      </div>
    </div>
  );
}
