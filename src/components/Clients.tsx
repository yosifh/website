import { useReducedMotion } from "framer-motion";
import { clients, type Client } from "@/data";

/**
 * جدار شعارات العملاء: شريطان يتحرّكان باتجاهين متعاكسين ويتوقفان عند المرور.
 * مع تقليل الحركة يتحوّل إلى شبكة ثابتة.
 */

function Logo({ client }: { client: Client }) {
  const Tag = client.href ? "a" : "div";
  return (
    <Tag
      className="logo-chip"
      title={`${client.name} — ${client.sector}`}
      {...(client.href ? { href: client.href, target: "_blank", rel: "noreferrer" } : {})}
    >
      <span className="logo-chip-mark">
        {client.logo ? (
          <img src={client.logo} alt={client.name} loading="lazy" />
        ) : (
          <span className="logo-chip-text">{client.name}</span>
        )}
      </span>
      <span className="logo-chip-meta">
        <strong>{client.name}</strong>
        <span>{client.sector}</span>
      </span>
    </Tag>
  );
}

export default function Clients() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className="logo-static">
        {clients.map((c) => (
          <Logo key={c.name} client={c} />
        ))}
      </div>
    );
  }

  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];

  return (
    <div className="logo-wall">
      {rows.map((row, i) => (
        <div className={`logo-track${i === 1 ? " reverse" : ""}`} key={i}>
          <div className="logo-run" style={{ animationDuration: `${row.length * 4.5}s` }}>
            {[...row, ...row].map((c, j) => (
              <div key={`${c.name}-${j}`} aria-hidden={j >= row.length ? true : undefined}>
                <Logo client={c} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
