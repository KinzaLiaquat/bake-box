
import { useState } from 'react';

const faqs = [
  {
    id: 1,
    question: "How can I order?",
    answer: "You can order through our website."
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer: "We accept cash and online payments."
  },
  {
    id: 3,
    question: "How long does delivery take?",
    answer: "Delivery usually takes 30 to 45 minutes."
  },
  {
    id: 4,
    question: "Can I cancel my order?",
    answer: "Yes, you can cancel before preparation starts."
  }
];

function FAQItem({ question, answer }) {

  const [open, setOpen] = useState(false);

  return (
    <div className={open ? "card open" : "card"}>

      <button onClick={() => setOpen(!open)}>
        {open ? "-" : "+"} {question}
      </button>

      {open && <p>{answer}</p>}

    </div>
  );
}

function FAQ() {

  return (
    <div>
      <h2>Frequently Asked Questions</h2>

      {faqs.map((faq) => (
        <FAQItem
          key={faq.id}
          question={faq.question}
          answer={faq.answer}
        />
      ))}

    </div>
  );
}

export default FAQ;
