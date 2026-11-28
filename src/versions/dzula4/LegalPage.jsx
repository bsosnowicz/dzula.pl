import { PageTop } from "./heroes/PageTop";
import { ANCHOR, INK, MUTED, WRAP_X, nbsp } from "./heroes/tokens";
import { BODY, HERO_H1, HERO_H1_SIZE } from "./x16/styles";

const LINK = "underline decoration-[#023055]/35 underline-offset-[4px] hover:decoration-[#e5683b]";

function Inline({ text }) {
  return text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(part))
      return (
        <a key={i} href={part} target="_blank" rel="noreferrer" className={`${LINK} break-all`}>
          {part}
        </a>
      );
    return nbsp(part);
  });
}

function Blocks({ blocks }) {
  const groups = [];
  for (const b of blocks) {
    const last = groups[groups.length - 1];
    if (b.li !== undefined && Array.isArray(last)) last.push(b.li);
    else groups.push(b.li !== undefined ? [b.li] : b.p);
  }
  return groups.map((g, i) =>
    Array.isArray(g) ? (
      <ul key={i} className="mt-4 grid list-disc gap-2 pl-6">
        {g.map((t, k) => (
          <li key={k}>
            <Inline text={t} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={i} className="mt-4">
        <Inline text={g} />
      </p>
    ),
  );
}

export function LegalPage({ title, docs }) {
  return (
    <div className="font-urbanist bg-white" style={{ color: INK }}>
      <PageTop>
        <div className={WRAP_X}>
          <h1 tabIndex={-1} className={`${HERO_H1} ${HERO_H1_SIZE}`}>
            {title}
          </h1>
        </div>
      </PageTop>
      <div className={`${WRAP_X} pb-24 lg:pb-32`}>
        <div className={`${BODY} max-w-[72ch]`}>
          {docs.map((doc) => (
            <article key={doc.id} id={doc.id} className={`${ANCHOR} pt-16 lg:pt-24`}>
              {docs.length > 1 && <h2 className="font-urbanist text-[28px] leading-[1.25] font-bold tracking-tight lg:text-[40px]">{doc.title}</h2>}
              {doc.sections.map((s, i) => (
                <section key={i} className="mt-10">
                  {s.heading && <h3 className="font-urbanist text-[20px] leading-[1.35] font-bold tracking-tight lg:text-[24px]">{s.heading}</h3>}
                  <div style={{ color: MUTED }}>
                    <Blocks blocks={s.blocks} />
                  </div>
                </section>
              ))}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
