import { useState } from "react";
import { IoChevronDownOutline } from "react-icons/io5";

import "./FAQs.css";

export default function FAQs({ data }) {
  const defaultIndex = data.items.findIndex((item) => item.defaultOpen);
  const [openIndex, setOpenIndex] = useState(
    defaultIndex >= 0 ? defaultIndex : 0,
  );

  function handleToggle(i) {
    setOpenIndex(openIndex === i ? -1 : i);
  }

  return (
    <section className="faq_section">
      <div className="faq_inner">
        <h2 className="faq_title">{data.title}</h2>

        <div className="faq_list">
          {data.items.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="faq_item">
                <button
                  className="question"
                  onClick={() => handleToggle(i)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <span className={`icon ${isOpen ? "iconOpen" : ""}`}>
                    <IoChevronDownOutline color="#087c20" />
                  </span>
                </button>
                <div className={`answer ${isOpen ? "answerOpen" : ""}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
