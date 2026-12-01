import { tools, type Tool } from "./data";
import { toolIcons } from "./toolIcons";

function Card({ t }: { t: Tool }) {
  const icon = t.img ? undefined : toolIcons[t.name];
  return (
    <li className="rd-tool">
      <span className={`rd-tool-ico${t.fill ? " rd-tool-ico-fill" : ""}`} style={icon || t.img ? undefined : { background: t.color, color: "#fff" }} aria-hidden="true">
        {t.img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.img} alt="" width={t.fill ? 46 : 28} height={t.fill ? 46 : 28} loading="lazy" decoding="async" />
        ) : icon ? (
          <svg viewBox="0 0 24 24" width="24" height="24"><path d={icon.path} fill={icon.hex} /></svg>
        ) : (
          t.letter
        )}
      </span>
      <span className="rd-tool-txt"><b>{t.name}</b><small>{t.use}</small></span>
      <span className={`rd-tool-tag rd-tool-tag-${t.tag.toLowerCase()}`}>{t.tag}</span>
    </li>
  );
}

// Two rows of tool cards that drift in opposite directions. The second copy of
// each row only makes the loop seamless, so screen readers skip it.
export default function RdToolsBelt() {
  const rows = [tools.slice(0, 7), tools.slice(7)];
  return (
    <section className="rd-tools" id="tools" aria-labelledby="tools-h">
      <div className="rd-wrap rd-tools-head" data-reveal>
        <div>
          <p className="rd-kicker">Tools I work with</p>
          <h2 id="tools-h">The kit behind the work.</h2>
          <p className="rd-tools-sub">What I use to plan, design, build and ship, and where it shows up in my work.</p>
        </div>
        <p className="rd-tools-count"><b>{tools.length}</b> tools</p>
      </div>
      <div className="rd-tools-belt">
        {rows.map((row, i) => (
          <div key={i} className={`rd-tools-row${i ? " rd-tools-row-rev" : ""}`}>
            <ul className="rd-tools-set">{row.map((t) => <Card key={t.name} t={t} />)}</ul>
            <ul className="rd-tools-set rd-tools-dup" aria-hidden="true">{row.map((t) => <Card key={t.name} t={t} />)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
