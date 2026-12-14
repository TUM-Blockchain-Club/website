import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { ADDRESS, CONTACT, LEGAL_NAME, LINKS } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${LEGAL_NAME} collects, uses and protects personal data, and how to exercise your rights.`,
};

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className="flex scroll-mt-36 flex-col gap-2 lg:gap-3">
      <h2 className="font-heading text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

const email = <a href={`mailto:${CONTACT.privacy}`}>{CONTACT.privacy}</a>;
const contact = (
  <address className="not-italic">
    {LEGAL_NAME}<br />
    {ADDRESS.street}<br />
    {ADDRESS.postcode} {ADDRESS.city}, {ADDRESS.country}<br />
    {email}
  </address>
);

export default function PrivacyPolicy() {
  return (
    <Container asChild className="pt-[200px] relative text-foreground flex flex-col">
      <article className="font-body text-md lg:text-lg">
        <div className="flex max-w-4xl flex-col gap-8 lg:gap-12 wrap-break-word [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:pl-6">
          <header className="flex flex-col gap-4">
            <h1 className="text-4xl text-left lg:text-start lg:text-[64px] font-heading font-bold leading-tight">
              Privacy Policy
            </h1>
            <p>
              This Privacy Policy explains how {LEGAL_NAME} collects, uses, and protects personal data submitted
              through our website (<Link href="/">www.tum-blockchain.com</Link>) and related online forms.
            </p>
            {contact}
            <p>
              By interacting with us through our website or forms, you consent to the collection and use of
              your personal data in accordance with this policy. If you do not agree, please refrain from
              submitting your personal data.
            </p>
            <p>
              We may update this policy from time to time. Updates become effective 180 days after they are
              published on our website. We encourage you to review this page periodically.
            </p>
          </header>

          <Section title="What Data We Collect">
            <p>
              We may collect and process your email address. Depending on your interaction with us (e.g., through
              a form), additional data may be collected. Please refer to the relevant section below.
            </p>
          </Section>

          <Section title="Purpose of Data Processing">
            <p>We process personal data for the following purposes.</p>
            <ul>
              <li>To communicate with you</li>
              <li>To handle inquiries or applications submitted via forms</li>
              <li>To send information about our events, initiatives, and activities, where applicable</li>
            </ul>
            <p>
              We will only process your data for additional purposes if we have obtained your explicit consent or
              are legally required to do so.
            </p>
          </Section>

          <Section title="Data Sharing and Processors">
            <p>We do not share your personal data with third parties except in the following cases.</p>
            <ul>
              <li>
                We use <a href={LINKS.tallyPrivacy}>Tally</a> as our form provider. Personal data submitted via
                Tally is accessible only to authorized members of the Club and used solely for the purpose indicated on the form.
              </li>
              <li>We use the providers described under <a href="#membership">Membership applications</a> for recruiting.</li>
              <li>If required by law, legal process, or to protect the Club’s legitimate interests.</li>
            </ul>
          </Section>

          <Section title="Data Retention">
            <p>
              Personal data is retained only as long as necessary to fulfill the purpose for which it was
              collected, and no longer than 2 years. Some data may be retained for longer if legally required
              (e.g., documentation, accountability).
            </p>
            <p>Non-personal, aggregated, or anonymized data may be retained indefinitely.</p>
          </Section>

          <Section title="Your Rights">
            <p>Applicable data protection laws, especially the GDPR, may give you the following rights.</p>
            <ul>
              <li>Access your personal data</li>
              <li>Request correction or deletion</li>
              <li>Restrict or object to processing</li>
              <li>Request data portability</li>
              <li>Withdraw your consent at any time</li>
              <li>Lodge a complaint with a supervisory authority</li>
            </ul>
            <p>To exercise your rights, contact {email}.</p>
          </Section>

          <Section title="Cookies and Tracking">
            <p>For information on our use of cookies and tracking technologies, please refer to our separate Cookie Policy.</p>
          </Section>

          <Section title="Security">
            <p>
              We implement reasonable technical and organizational measures to protect your data. However, due to
              the inherent risks of online transmission, we cannot guarantee absolute security.
            </p>
          </Section>

          <Section title="Contact">{contact}</Section>

          <Section title="Membership applications" id="membership">
            <p>
              We use your name, contact details, education, application answers, CV and consent record to review
              your application and contact you. Authorized Club members use the recruiting platform to record
              reviews, interview notes, decisions and the status of correspondence.
            </p>
            <p>
              Vercel hosts our application form and recruiting platform. We store applications and private CVs
              in Supabase. After submission, we process uploads in an isolated Vercel Sandbox, convert DOCX
              files to PDF and compress PDFs. We remove the temporary upload after processing. Reviewers access
              the resulting PDF through short-lived links.
            </p>
            <p>
              We use Google Workspace to send recruiting emails and receive replies through our recruiting group.
              The platform uses email headers to track replies and stop automated reminders.
            </p>
            <h3 className="font-heading text-xl font-bold">Cloudflare Turnstile</h3>
            <p>
              We use Cloudflare Turnstile on the final step of the membership application to prevent automated
              submissions. The check runs in the background. Cloudflare processes technical information such as
              your IP address and browser signals. Our server checks the verification token with Cloudflare.
              See the <a href={LINKS.turnstilePrivacy}>Cloudflare Turnstile Privacy Addendum</a>.
            </p>
            <p>To limit repeated submissions, we use a salted hash of your IP address as a rate limit identifier.</p>
          </Section>

          <Section title="Contact Form Addendum">
            <p>Our <a href={LINKS.contactForm}>contact form</a> collects your name, email address and message or inquiry content.</p>
            <p>We use this information to respond to inquiries and provide follow-up communication.</p>
            <p>The legal basis is Article 6(1)(f) GDPR – legitimate interest in handling contact requests.</p>
            <p>
              Data is retained for up to 12 months after the last communication, unless required longer for
              legal or accountability reasons. Data is submitted via <a href={LINKS.tallyPrivacy}>Tally</a> and stored securely.
            </p>
          </Section>

          <Section title="Partnership Form Addendum">
            <p>Our <a href={LINKS.partnerForm}>partnership form</a> collects the following information.</p>
            <ul>
              <li>Organization name</li>
              <li>Contact person’s name and email</li>
              <li>Telegram username (optional)</li>
              <li>Website link (optional)</li>
              <li>Type of organization</li>
              <li>Responses to open-ended questions regarding partnership interest</li>
            </ul>
            <p>We use this information to evaluate potential partnerships and follow up with interested organizations.</p>
            <p>
              The legal bases are Article 6(1)(b) GDPR – pre-contractual communication, and Article 6(1)(f) GDPR –
              legitimate interest in growing our network.
            </p>
            <p>
              Data is stored for up to 2 years or until a partnership is formally declined, whichever is sooner.
              Data is submitted via Tally, with access restricted to authorized members of the Club.
            </p>
          </Section>

          <Section title="Analytics and Tracking Technologies">
            <h3 className="font-heading text-xl font-bold">Use of Strapi (Data Management System)</h3>
            <p>
              We use a self-hosted instance of Strapi, an open-source content management system (CMS), to manage
              and store personal data submitted through our website and online forms.
            </p>
            <p>
              Strapi is used solely for internal data processing purposes, including managing contact inquiries,
              applications, and event-related submissions.
            </p>
            <p>
              All data submitted via our website that is stored in Strapi is hosted on servers fully controlled
              by {LEGAL_NAME} No third party (including Strapi.io or any cloud provider) has access to this data
              unless otherwise stated in this policy.
            </p>
            <p>
              Under Article 6(1)(b) GDPR, processing is necessary for handling your inquiry or pre-contractual
              communication. Article 6(1)(f) GDPR covers our legitimate interest in maintaining and organizing
              internal data flows securely.
            </p>
            <p>
              We implement appropriate technical and organizational measures to secure data stored in our Strapi
              system against unauthorized access, alteration, or deletion.
            </p>
            <p>For more information, see <a href={LINKS.strapiPrivacy}>Strapi’s privacy policy</a>.</p>
          </Section>
        </div>
      </article>
    </Container>
  );
}
