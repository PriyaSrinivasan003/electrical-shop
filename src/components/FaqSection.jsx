import { FAQS } from '../data/seo';

// Visible Q&A: answer engines only trust FAQ markup that matches on-page text.
export default function FaqSection({ topic, title = 'Frequently Asked Questions' }) {
  const items = FAQS[topic];
  return (
    <section className="py-14 bg-white border-t border-gray-100" aria-labelledby={`faq-${topic}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id={`faq-${topic}`} className="text-2xl sm:text-3xl font-black text-[#142B45] mb-6">
          {title}
        </h2>
        <div className="space-y-3">
          {items.map((f) => (
            <details key={f.q} className="group rounded-xl border border-gray-200 bg-[#FAF8F5] p-4 open:border-[#FF8E01]">
              <summary className="cursor-pointer font-bold text-[#142B45] text-sm sm:text-base list-none flex justify-between gap-3">
                <span>{f.q}</span>
                <span className="text-[#FF8E01] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
