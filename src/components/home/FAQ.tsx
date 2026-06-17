"use client";

import { useState } from "react";

export default function FAQSection() {
  const faqs = [
    {
      question: "How long will it take to receive my order?",
      answer:
        "We handover all of our shipments the very next day morning to our shipping partners. We deliver our orders within 4 to 5 days. All custom and offline orders take a bit higher time.",
    },
    {
      question: "Can i request for a custom order?",
      answer:
        "Yes. We do offer customized packaging solutions for brands and businesses.",
    },
    {
      question: "How can i get more discount?",
      answer:
        "Bulk orders and promotional coupons can help you get additional discounts.",
    },
    {
      question: "Why is your packaging better than a local vendor?",
      answer:
        "We use premium quality materials and consistent manufacturing standards to ensure reliability and durability.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="bg-surface py-20">
      <div className="max-w-container-max mx-auto px-gutter-desktop">
        {/* TITLE */}
        <h2 className="font-display text-display-lg text-primary mb-14">FAQ</h2>

        {/* FAQ LIST */}
        <div className="flex flex-col">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="
                  border-b
                  border-outline-variant
                "
              >
                {/* QUESTION */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="
                    w-full
                    py-8
                    flex
                    items-start
                    justify-between
                    gap-6
                    text-left
                  "
                >
                  <span
                    className="
                      text-headline-md
                      text-primary
                      font-medium
                      leading-snug
                    "
                  >
                    {faq.question}
                  </span>

                  <span
                    className={`
                      text-2xl
                      text-primary
                      transition-transform
                      duration-250
                      ${isOpen ? "rotate-180" : ""}
                    `}
                  >
                    ⌄
                  </span>
                </button>

                {/* ANSWER */}
                <div
                  className={`
                    grid
                    transition-all
                    duration-400
                    ease-in-out
                    ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 pb-8"
                        : "grid-rows-[0fr] opacity-0"
                    }
                  `}
                >
                  <div className="overflow-hidden">
                    <div className="max-w-4xl">
                      <p
                        className="
                          text-body-lg
                          text-on-surface
                          leading-relaxed
                        "
                      >
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
