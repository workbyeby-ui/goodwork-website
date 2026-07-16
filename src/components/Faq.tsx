export type FaqItem = {
  question: string;
  answer: string;
};

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-border">
      {items.map((item, i) => (
        <details
          key={item.question}
          className={`group py-[22px] ${i < items.length - 1 ? "border-b border-border" : ""}`}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between text-[16.5px] font-semibold sm:text-[17px]">
            {item.question}
            <span className="faq-plus ml-4 shrink-0 text-xl text-red transition-transform">
              +
            </span>
          </summary>
          <p className="mt-3.5 text-[15px] leading-relaxed text-brown-1 sm:text-[15.5px]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
