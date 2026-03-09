import React, { useState } from "react";

const Faq = () => {
  const [open, setOpen] = useState(null);

  const data = [
    {
      question: "Как я могу оплатить заказ?",
      answer: "Вы можете оплатить заказ онлайн или курьеру при получении."
    },
    {
      question: "Могу ли я изменить адрес и время доставки?",
      answer:
        "Каждый вечер, в день доставки, с вами свяжется курьер примерно с 19:00 до 20:00."
    },
    {
      question: "Могу ли я перенести день доставки?",
      answer: "Да, вы можете перенести день доставки через поддержку."
    },
    {
      question: "Могу ли я приостановить доставку?",
      answer: "Да, вы можете приостановить доставку на нужный срок."
    }
  ];

  return (
    <div className="faq">
      <h2>Частые вопросы</h2>

      {data.map((item, index) => (
        <div key={index} className="faq-item">
          <div
            className="faq-question"
            onClick={() => setOpen(open === index ? null : index)}
          >
            {item.question}
          </div>

          {open === index && (
            <div className="faq-answer">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Faq;
