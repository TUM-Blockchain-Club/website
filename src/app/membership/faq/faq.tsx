'use client';

import React, { useRef, useState } from 'react';
import { Accordion } from '@/components/accordion/Accordion';
import { CONTACT, DEPARTMENTS, DepartmentName, EXTERNAL_RELATIONS, MEMBERSHIP_FEE } from '@/content/site';
import { useRecruitingPhase } from '@/components/recruiting/useRecruitingPhase';
import type { PublicCycle, WebsitePhase } from '@/types/recruiting';
import { closedSentence, formatDateTime, lowerFirst, openSentence } from '@/util/recruitingCycle';

interface Faq {
  question: string;
  answer: string;
}

// Departments in the order of DEPARTMENTS (src/content/site.ts).
const departmentAnswers: Record<DepartmentName, string> = {
  [EXTERNAL_RELATIONS]:
    "The team is tasked with expanding and nurturing the organization's network through targeted outreach and partnership development. This includes engaging with university clubs, securing and maintaining partnerships, exploring new collaboration opportunities and fundraising for conferences. The department also runs the TBC Trading Challenge.",
  Industry:
    "Industry is a mission-driven department that organizes web3 projects for student teams in cooperation with partners from the industry.",
  "IT & Development":
    "IT & Development builds and runs the club's platforms and infrastructure: the website, the membership platform and access management, and this term the platform for the TBC Trading Challenge. The department also runs technical workshops on Ethereum and the EVM.",
  "Legal & Finance":
    "The department oversees financial management, including budgeting and accounting, and handles legal aspects such as contracts and taxation.",
  Marketing:
    "The marketing team creates campaigns for events and takes care of branding and content creation, including for social media. The team is also responsible for creating merch and marketing materials.",
  Research:
    "Research runs part-time research collaborations with universities, research institutes and companies. Small teams of mostly master's students work on open problems in cryptography, distributed systems and, soon, quantitative finance, with the goal of publishing an academic paper.",
  "Web3 Talents":
    "Web3 Talents runs our free Blockchain Fundamentals program for anyone who wants to learn about blockchain, and connects participants with people from the industry.",
};

const NOTIFY = 'Sign up for our newsletter at the bottom of this page to hear when applications open.';

// Timing follows the live recruiting cycle (dates set on the membership platform).
const whenToApply = (cycle: PublicCycle | null, phase: WebsitePhase): string => {
  if (cycle && phase === 'open') {
    return `${openSentence(cycle)} Apply with the form on our website (Membership → Apply now).`;
  }
  if (cycle && phase === 'upcoming') {
    return `Applications for the ${lowerFirst(cycle.name)} open on ${formatDateTime(cycle.opensAt)} and close on ${formatDateTime(cycle.closesAt)}. ${NOTIFY}`;
  }
  return `${closedSentence(cycle)} ${NOTIFY}`;
};

const buildFaqs = (activeMembers: number | null, cycle: PublicCycle | null, phase: WebsitePhase): Faq[] => [
  {
    question: 'When can I apply?',
    answer: whenToApply(cycle, phase),
  },
  {
    question: 'What departments are there?',
    answer: DEPARTMENTS.map((name) => `${name}: ${departmentAnswers[name]}`).join("\n\n"),
  },
  {
    question: 'How many members do you have?',
    answer: activeMembers
      ? `We have ${activeMembers} active members, plus advisors and alumni.`
      : 'Our active members are supported by advisors and alumni.',
  },
  {
    question: 'Is there any membership fee?',
    answer: `Yes, our membership fee is ${MEMBERSHIP_FEE}. Don't worry, you will be compensated through many other benefits through our activities 😉`,
  },
  {
    question: 'What kind of study do I have to do to join the club?',
    answer: 'Any kind of study is right to join our club. The only thing that matters is your motivation and eagerness to learn more about blockchain technologies.'
  },
  {
    question: 'How much time do I have to spend for the Club?',
    answer: 'There\'s no formal time requirement for the club. However, to get the most out of the experience, consider being actively involved in key events, discussions, and projects. It\'s also important to know that we are a team of highly motivated individuals passionate about becoming the leading student Blockchain club worldwide! While we don\'t have rigid working hours, our members consistently put in around 10 hours a week – and often much more – because the impact of our work drives them.  Of course, we understand that your schedule can fluctuate, and we\'ll always be flexible, especially during exam periods.'
  },
  {
    question: 'What does the application process look like?',
    answer: `The current process of recruiting is simple, with two steps. The first step is the written application: while applications are open, you fill out the application form on our website and upload your CV as a PDF. You get a confirmation email shortly after. After an initial screening of written applications, the selected candidates move on to an interview with TUM Blockchain Club members. After the final round of interviews, the candidates who make the cut are invited to join our community. If anything about your application needs to change, write to ${CONTACT.recruiting}.`
  },
  {
    question: 'I can\'t be there for the kickoff event, should I still apply?',
    answer: 'At the onboarding event, you will get to know all active members and new joiners and be onboarded to all IT tools. You will also learn everything you need to know about your membership and get to know the department you will be working in. That\'s why it\'s super important that you are there in person for the entire period! If you can\'t be there and have a really good reason for this, please let us know when you submit your application.'
  },
  {
    question: 'How can I reach out to the TBC?',
    answer: `Email us at ${CONTACT.general} and we will get back to you promptly.`
  }

];

/**
 * FAQ accordion component.
 * Renders each FAQ item as a Radix-UI Accordion.Item and gives fully-controlled
 * open/close state via React state. Styling mirrors the original departments
 * accordion so you can drop-in replace it.
 */
export interface FAQAccordionProps {
  /** Board plus members, from the member data. null when unavailable. */
  activeMembers: number | null;
  /** Live recruiting cycle; null shows the closed fallback. */
  cycle: PublicCycle | null;
}

const FAQAccordion: React.FC<FAQAccordionProps> = ({ activeMembers, cycle }) => {
  const phase = useRecruitingPhase(cycle);
  const faqs = buildFaqs(activeMembers, cycle, phase);
  const [activeItem, setActiveItem] = useState<string | undefined>();
  const accordionRef = useRef<HTMLDivElement>(null);

  return (
    <div className="px-4 md:px-8 lg:px-16 text-white">
      {/* Page Title */}
      <div className="flex flex-col gap-2 w-full justify-center items-center mb-12">
        <h3 className="text-accent text-center uppercase font-heading font-bold tracking-widest">
          Frequently Asked Questions
        </h3>
        <h1 className="text-3xl text-center lg:text-5xl font-heading font-bold leading-tight">
          Club FAQs
        </h1>
      </div>

      {/* Accordion */}
      <Accordion.Root
        ref={accordionRef}
        type="single"
        collapsible
        value={activeItem}
        onValueChange={setActiveItem}
        className="space-y-4"
      >
        {faqs.map((faq, index) => (
          <Accordion.Item
            key={index}
            value={`item-${index}`}
          >
            <Accordion.Trigger>{faq.question}</Accordion.Trigger>
            <Accordion.Content><p className='whitespace-pre-line'>{faq.answer}</p></Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
};

export default FAQAccordion;
