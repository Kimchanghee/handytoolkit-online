import type { Faq, PostLink } from '@/content/site-faq';

export function FaqSection({ title, faq }: { title: string; faq: Faq }) {
  return (
    <section id="faq" className="guide">
      <h2>{title}</h2>
      <dl>
        {faq.map(([q, a]) => (
          <div key={q}>
            <dt>{q}</dt>
            <dd>{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** The blog is static HTML outside the Next router, so these are plain links. */
export function PostList({ title, posts }: { title: string; posts: PostLink[] }) {
  if (!posts.length) return null;
  return (
    <section className="guide">
      <h2>{title}</h2>
      <ul className="guide-posts">
        {posts.map((p) => (
          <li key={p.slug}>
            <a href={p.href}>{p.title}</a>
            <p>{p.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const faqLd = (url: string, locale: string, faq: Faq) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  url,
  inLanguage: locale,
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});
