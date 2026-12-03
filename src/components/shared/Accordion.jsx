import { useState } from "react";

// Accordion/FAQ: satu item terbuka pada satu waktu, tinggi dianimasikan dengan CSS grid
export default function Accordion({ entries, initiallyOpenId = null }) {
  const [openEntryId, setOpenEntryId] = useState(initiallyOpenId);

  return (
    <div className="faq-list">
      {entries.map((entry) => {
        const isOpen = entry.id === openEntryId;
        return (
          <div key={entry.id} className={`faq-item ${isOpen ? "open" : ""}`}>
            <h3 className="faq-heading">
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                aria-controls={`${entry.id}-answer`}
                onClick={() => setOpenEntryId(isOpen ? null : entry.id)}
              >
                <span>{entry.question}</span>
                <i className="fa-solid fa-plus faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={`${entry.id}-answer`} className="faq-answer" role="region">
              <div className="faq-answer-inner">
                <p className="dim">{entry.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
