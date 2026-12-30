import { Plus } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';

const questions = [
  {
    question: 'What does it cost?',
    answer: "Nothing for your venue to start. We'll take you through pricing when we plan your pilot.",
  },
  { question: 'Which POS do you work with?', answer: 'Odoo and Syrve today. Others on request.' },
  { question: 'How long does setup take?', answer: "Up to 5 days of on-site testing, then you're live." },
  { question: 'What if the internet or POS goes down?', answer: 'Guests pay the usual way. Kito adds an option and replaces nothing.' },
  { question: 'Do staff need training?', answer: 'Barely. Guests do the paying; staff see when a table is settled.' },
  { question: 'Is guest data safe?', answer: 'Ask us about how Kito protects guest data when we plan your pilot.' },
];

export function Faq() {
  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Questions">Good to know.</SectionHeading>
        <div className="max-w-3xl border-t border-border">
          {questions.map(({ question, answer }) => (
            <details key={question} data-analytics-event="faq_open" className="group border-b border-border">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-gutter-md py-gutter-md font-title text-title-md text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
                {question}
                <Plus aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="pb-gutter-lg font-body text-body-md text-ink-secondary">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
