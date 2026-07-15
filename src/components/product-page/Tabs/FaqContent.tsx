import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = {
  question: string;
  answer: string;
};

const faqsData: FaqItem[] = [
  {
    question: "我该如何确认产品是否为正品？",
    answer:
      "请通过官方渠道购买，并查看产品包装、防伪标识等，确保产品为正品。我们支持拆解验货,具体流程请联系客服2号。微信：NeoPuff2",
  },
  {
    question: "口味如何选择？",
    answer:
      "每个品牌对口味的调配都不一样，请根据个人口味选择。我们客户全部经过培训对每个口味进行评测，若拿不定主意可以让客服1号推荐。微信:NeoPuff1",
  },
  {
    question: "产品如何运输？",
    answer:
      "我们支持全球运输，具体物流方式请联系客服2号。微信:NeoPuff2",
  },
];

const FaqContent = () => {
  return (
    <section>
      <h3 className="text-xl sm:text-2xl font-bold text-black mb-5 sm:mb-6">
        常见问题
      </h3>
      <Accordion type="single" collapsible>
        {faqsData.map((faq, idx) => (
          <AccordionItem key={idx} value={`item-${idx + 1}`}>
            <AccordionTrigger className="text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default FaqContent;
