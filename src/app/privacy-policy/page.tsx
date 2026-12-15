import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { ADDRESS, CONTACT, LEGAL, LEGAL_NAME, LINKS } from "@/content/site";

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

function Subsection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h3 className="font-heading text-xl font-bold">{title}</h3>
      {children}
    </>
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
            <p>Last updated: {LEGAL.privacyPolicyUpdated}</p>
            <p>
              This Privacy Policy explains how {LEGAL_NAME} collects, uses, and protects personal data submitted
              through our website (<Link href="/">www.tum-blockchain.com</Link>) and related online forms. The
              controller responsible for this processing is:
            </p>
            {contact}
            <p>
              For each kind of processing, this policy states which data we use, why, on which legal basis under
              the General Data Protection Regulation (GDPR), who receives it and how long we keep it.
            </p>
            <p>
              We may update this policy from time to time. We publish every change on this page and update the
              date above. The version published when you submit your data applies to it. If a change affects how
              we use data we already hold, we will inform you before the change applies.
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
            <p>
              We do not share your personal data with third parties except in the following cases. Our service
              providers process personal data only on our behalf and on our instructions, under data processing
              agreements (Article 28 GDPR).
            </p>
            <ul>
              <li>
                We use <a href={LINKS.tallyPrivacy}>Tally</a> as the form provider for our contact and partnership
                forms. Personal data submitted via Tally is accessible only to authorized members of the Club and
                used solely for the purpose indicated on the form.
              </li>
              <li>
                For membership applications we use Vercel, Supabase, Google Workspace and Cloudflare, as described
                under <a href="#membership">Membership applications</a>.
              </li>
              <li>
                For our newsletter we use Mailgun, as described under <a href="#newsletter-privacy">Newsletter</a>.
              </li>
              <li>If required by law, legal process, or to protect the Club’s legitimate interests.</li>
            </ul>
          </Section>

          <Section title="Transfers Outside the EU">
            <p>
              Some of our service providers are based in the United States (Vercel, Supabase, Google, Cloudflare
              and Mailgun), so personal data may be accessed from or transferred to countries outside the European
              Union and the European Economic Area. Where this happens, the transfer is based on an adequacy
              decision of the European Commission (Article 45 GDPR), for the United States the EU-U.S. Data Privacy
              Framework where the recipient is certified under it, or otherwise on the EU Standard Contractual
              Clauses (Article 46(2)(c) GDPR). You can request a copy of these safeguards from {email}.
            </p>
          </Section>

          <Section title="Data Retention">
            <p>
              Unless a section below states a specific period, we do not delete personal data after a fixed
              period. We keep it as long as it serves the purpose for which it was collected, as described in each
              section. You can ask us to delete your data at any time, as described
              under <a href="#rights">Your Rights</a>.
            </p>
            <p>Non-personal, aggregated, or anonymized data may be retained indefinitely.</p>
          </Section>

          <Section title="Your Rights" id="rights">
            <p>Under the GDPR you have the following rights regarding your personal data.</p>
            <ul>
              <li>Access your personal data (Article 15 GDPR)</li>
              <li>Request correction of inaccurate data (Article 16 GDPR)</li>
              <li>Request deletion of your data (Article 17 GDPR)</li>
              <li>Request restriction of processing (Article 18 GDPR)</li>
              <li>Request data portability (Article 20 GDPR)</li>
              <li>Withdraw any consent you have given at any time, with effect for the future (Article 7(3) GDPR)</li>
            </ul>
            <p>
              <strong>Right to object (Article 21 GDPR):</strong> where we process your data based on our
              legitimate interests (Article 6(1)(f) GDPR), you can object at any time on grounds relating to your
              particular situation. We will then stop processing your data unless we can demonstrate compelling
              legitimate grounds that override your interests, rights and freedoms, or the processing serves to
              establish, exercise or defend legal claims.
            </p>
            <p>
              To exercise your rights, contact {email}. You also have the right to lodge a complaint with a data
              protection supervisory authority, in particular the one responsible for us, the{" "}
              <a href={LINKS.supervisoryAuthority}>Bavarian State Office for Data Protection Supervision (BayLDA)</a>.
            </p>
          </Section>

          <Section title="Automated Decision-Making">
            <p>
              We do not make decisions based solely on automated processing, including profiling, that produce
              legal effects concerning you or similarly significantly affect you (Article 22 GDPR).
            </p>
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
            <Subsection title="What we collect">
              <p>
                Our application form asks for your name and email address, your LinkedIn and GitHub profiles,
                whether you will be in Munich during the semester, your university, subject, degree and semester,
                your answers to our questions about your motivation and experience, your interest in each of our
                departments, the hours per week you can commit, your availability for the onboarding weekend, your
                CV, and a record of when you confirmed that you have read this policy.
              </p>
              <p>
                During the process, authorized Club members add reviews, scores, interview notes, decisions and the
                status of our correspondence with you. Reviewers may also look at the public information on the
                LinkedIn and GitHub profiles you link to.
              </p>
            </Subsection>

            <Subsection title="Required and optional information">
              <p>
                The form marks which fields are required. You cannot submit an application without them, because
                we decide on your admission to the Club based on this information. In the current form, these are
                required:
              </p>
              <ul>
                <li>Full name and email address</li>
                <li>LinkedIn profile</li>
                <li>Whether you are located in Munich for the upcoming semester, and your motivation if not</li>
                <li>University, subject, degree and current semester</li>
                <li>Your connection to blockchain, the projects you are most proud of, and what makes you stand out</li>
                <li>Whether you have taken part in a hackathon before, and your experience if so</li>
                <li>Your interest in each department and the hours per week you can commit</li>
                <li>Your CV (PDF or DOCX)</li>
                <li>Confirmation that you have read this privacy policy</li>
              </ul>
              <p>
                Your GitHub profile, the &ldquo;Own Initiative!&rdquo; answer and your onboarding availability are
                optional. If you provide them, we consider them in our decision.
              </p>
            </Subsection>

            <Subsection title="How we use it">
              <p>
                We use this information to review your application, invite you to an interview, decide on your
                admission to the Club and contact you about your application. Board Members review every
                application and make the decision. The recruiting platform may highlight answers that do not match
                our admission criteria, for example if you will not be in Munich, but it does not decide on its own.
              </p>
              <p>
                We send you emails about your application, including a confirmation with a link to withdraw your
                application, interview invitations and our decision. If you do not reply to an interview invitation
                or acceptance, we send up to two reminders. Interview invitations contain a booking link to the
                interviewer&apos;s scheduling tool, which processes the details you enter when booking a slot.
              </p>
            </Subsection>

            <Subsection title="Legal bases">
              <ul>
                <li>
                  Reviewing your application, interviews, our decision and the related emails are steps you request
                  before joining the Club (Article 6(1)(b) GDPR).
                </li>
                <li>
                  Spam protection, rate limiting, reminders, reply tracking and keeping a record of your consent and
                  of our decisions are based on our legitimate interests in a secure, reliable and well-documented
                  admission process (Article 6(1)(f) GDPR).
                </li>
              </ul>
            </Subsection>

            <Subsection title="Service providers and storage">
              <p>
                Vercel hosts our application form and recruiting platform. We store applications and private CVs
                in Supabase, on servers in the European Union (Ireland). After submission, we process uploads in an
                isolated Vercel Sandbox, convert DOCX files to PDF and compress PDFs. We remove the temporary upload
                after processing. Reviewers access the resulting PDF through short-lived links.
              </p>
              <p>
                We use Google Workspace to send recruiting emails and receive replies through our recruiting group.
                The platform uses email headers to track replies and stop automated reminders.
              </p>
            </Subsection>

            <Subsection title="Cloudflare Turnstile">
              <p>
                We use Cloudflare Turnstile on the final step of the membership application to prevent automated
                submissions. The check runs in the background. Cloudflare processes technical information such as
                your IP address and browser signals. Our server checks the verification token with Cloudflare.
                See the <a href={LINKS.turnstilePrivacy}>Cloudflare Turnstile Privacy Addendum</a>.
              </p>
              <p>To limit repeated submissions, we use a salted hash of your IP address as a rate limit identifier.</p>
            </Subsection>

            <Subsection title="Retention and deletion">
              <p>
                We do not delete applications after a fixed period. We keep your application, CV, the reviews,
                interview notes, decisions and related correspondence as a record of our recruiting and admission
                decisions, including when you apply again.
              </p>
              <p>
                You can ask us to delete your application data at any time by writing to {email}. We will then
                delete it without undue delay, unless we must keep specific parts to comply with a legal obligation
                or to establish, exercise or defend legal claims. In that case we keep only those parts and use them
                only for that purpose.
              </p>
              <p>
                Withdrawing your application with the link in your confirmation email ends the application process
                but does not delete your data. If you also want your data deleted, please tell us.
              </p>
            </Subsection>
          </Section>

          <Section title="Newsletter" id="newsletter-privacy">
            <p>
              You can sign up for our newsletter with your email address in the website footer. We use a double
              opt-in: we first send you a confirmation email, and we add your address to our mailing list only
              after you click the link in it. The link expires after 48 hours. Until then we do not store your
              signup.
            </p>
            <p>
              When you confirm, we store your email address together with the time you signed up and confirmed,
              where on our website you signed up and the version of the consent text you agreed to. We use your
              address to send you information about our events, initiatives and activities.
            </p>
            <p>
              We send the newsletter through <a href={LINKS.mailgunPrivacy}>Mailgun</a> (Mailgun Technologies,
              Inc.), using Mailgun&apos;s EU region. Mailgun records whether each email was delivered and whether
              it was opened and which links in it were clicked. We copy these delivery events to our member
              platform (Supabase) to check that our newsletters arrive and to see which content is of interest.
            </p>
            <p>
              The legal basis for sending the newsletter and for the delivery, open and click tracking is your
              consent (Article 6(1)(a) GDPR and, for the tracking, Section 25(1) of the German
              Telecommunications Digital Services Data Protection Act, TDDDG). We keep the record of your consent
              based on our legitimate interest in being able to prove it (Article 6(1)(f) GDPR).
            </p>
            <p>
              You can withdraw your consent and unsubscribe at any time with the link in every newsletter or by
              writing to {email}. We keep your address on the list until you unsubscribe. After that we keep it
              marked as unsubscribed, so that we do not email you again, together with the record of your
              consent. You can ask us to delete these as well.
            </p>
          </Section>

          <Section title="Contact Form Addendum">
            <p>Our <a href={LINKS.contactForm}>contact form</a> collects your name, email address and message or inquiry content.</p>
            <p>We use this information to respond to inquiries and provide follow-up communication.</p>
            <p>The legal basis is Article 6(1)(f) GDPR – legitimate interest in handling contact requests.</p>
            <p>
              We do not delete contact requests after a fixed period. We keep them as a record of our
              correspondence. You can ask us to delete them at any time by writing to {email}. Data is submitted
              via <a href={LINKS.tallyPrivacy}>Tally</a> and stored securely.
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
        </div>
      </article>
    </Container>
  );
}
