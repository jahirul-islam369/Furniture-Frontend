import React from "react";
import image from "../../assets/Others/FaqImg.png";
import Title from "../Shared/Title";

const Faq = () => {
  const faqData = [
    {
      id: 1,
      question: "What Facilities Does Your Hotel Have?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad voluptate doloribus eos sunt labore ea enim voluptatem, sequi voluptas rem doloremque architecto. Libero, vero natus.",
    },
    {
      id: 2,
      question: "How Do I Book A Room For My Vacation?",
      answer:
        "You can book a room by visiting our website and using the online reservation system or contacting our support team.",
    },
    {
      id: 3,
      question: "How We are best among others?",
      answer:
        "We provide top-notch facilities, great hospitality, and premium quality rooms with outstanding customer support.",
    },
    {
      id: 4,
      question: "Is There Any Fitness Center In Your Hotel?",
      answer:
        "Yes, we offer a fully equipped fitness center available for all guests from 6 AM to 10 PM.",
    },
    {
      id: 5,
      question: "What Type Of Room Service Do You Offer?",
      answer:
        "We provide 24/7 room service including meals, beverages, laundry, and housekeeping support.",
    },
    {
      id: 6,
      question: "What Facilities Does Your Hotel Have?",
      answer:
        "Our facilities include free Wi-Fi, swimming pool, spa, restaurant, gym, conference room, and more.",
    },
    {
      id: 7,
      question: "How Do I Book A Room For My Vacation?",
      answer:
        "You can easily book online through our website or mobile app with instant confirmation.",
    },
  ];

  return (
    <div className="container mx-auto  ">
      <div className=" pt:0 md:pt-10 ">
        <Title title={"Frequently Asked Questions (FAQ)"} />
      </div>
      <div className="flex  flex-col md:flex-row gap-10 ">
        <img src={image} alt="" className="flex-1 p-4 md:p-0" />

        <div className="flex-1 space-y-2">
          {faqData.map((item) => (
            <div className="collapse collapse-arrow bg-base-100 border border-base-300">
              <input type="radio" name="my-accordion-2" defaultChecked />
              <div className="collapse-title font-semibold">
                {item.question}
              </div>
              <div className="collapse-content text-sm">{item.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;
