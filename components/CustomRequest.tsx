"use client";

import { useState } from "react";
import { MessageCircle, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { mailtoLink, whatsappLink } from "@/lib/contact";
import Reveal from "./Reveal";

const fieldClass =
  "w-full rounded-[12px] border border-warm-white/15 bg-deep-black px-4 py-3 text-sm text-warm-white placeholder:text-warm-white/35 focus:border-refer-yellow focus:outline-none";

type ServiceKey = "web" | "mobile" | "design" | "network" | "other";

export default function CustomRequest() {
  const { t } = useLanguage();
  const c = t.custom;
  const [name, setName] = useState("");
  const [service, setService] = useState<ServiceKey>("web");
  const [budget, setBudget] = useState(0);
  const [deadline, setDeadline] = useState("");
  const [details, setDetails] = useState("");
  const [touched, setTouched] = useState(false);

  const L = t.messages.labels;
  const body = [
    t.messages.customHeader,
    "",
    `${L.name}: ${name}`,
    `${L.service}: ${c.serviceOptions[service]}`,
    `${L.budget}: ${c.budgetOptions[budget]}`,
    deadline ? `${L.deadline}: ${deadline}` : null,
    `${L.details}: ${details}`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const valid = name.trim().length > 0 && details.trim().length > 0;

  const submit = (e: React.MouseEvent) => {
    if (!valid) {
      e.preventDefault();
      setTouched(true);
    }
  };

  return (
    <section id="custom" className="section-pad bg-dark-surface border-t border-warm-white/10 scroll-mt-20">
      <div className="container-max grid md:grid-cols-12 gap-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-refer-yellow mb-4">{c.eyebrow}</p>
          <h2 className="font-heading text-balance text-3xl md:text-4xl font-semibold text-warm-white mb-5">
            {c.title}
          </h2>
          <p className="text-muted-gray">{c.description}</p>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          <div className="grid gap-5">
            <div>
              <label htmlFor="c-name" className="block text-sm text-warm-white/80 mb-2">{c.name}</label>
              <input id="c-name" className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} placeholder={c.namePlaceholder} />
              {touched && !name.trim() && <p className="mt-1.5 text-xs text-refer-yellow">{c.required}</p>}
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="c-service" className="block text-sm text-warm-white/80 mb-2">{c.service}</label>
                <select id="c-service" className={fieldClass} value={service} onChange={(e) => setService(e.target.value as ServiceKey)}>
                  {(Object.keys(c.serviceOptions) as ServiceKey[]).map((k) => (
                    <option key={k} value={k}>{c.serviceOptions[k]}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="c-budget" className="block text-sm text-warm-white/80 mb-2">{c.budget}</label>
                <select id="c-budget" className={fieldClass} value={budget} onChange={(e) => setBudget(Number(e.target.value))}>
                  {c.budgetOptions.map((b, i) => (
                    <option key={b} value={i}>{b}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="c-deadline" className="block text-sm text-warm-white/80 mb-2">{c.deadline}</label>
              <input id="c-deadline" className={fieldClass} value={deadline} onChange={(e) => setDeadline(e.target.value)} placeholder={c.deadlinePlaceholder} />
            </div>

            <div>
              <label htmlFor="c-details" className="block text-sm text-warm-white/80 mb-2">{c.details}</label>
              <textarea id="c-details" rows={5} className={fieldClass} value={details} onChange={(e) => setDetails(e.target.value)} placeholder={c.detailsPlaceholder} />
              {touched && !details.trim() && <p className="mt-1.5 text-xs text-refer-yellow">{c.required}</p>}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={valid ? whatsappLink(body) : "#custom"}
                target={valid ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={submit}
                className="inline-flex items-center gap-2 rounded-[12px] bg-refer-yellow px-6 py-3.5 text-sm font-medium text-deep-black hover:bg-refer-yellow-dim transition-colors"
              >
                <MessageCircle size={16} />
                {c.submit}
              </a>
              <span className="text-sm text-muted-gray">
                {c.orEmail}{" "}
                <a
                  href={valid ? mailtoLink(t.messages.emailSubject, body) : "#custom"}
                  onClick={submit}
                  className="inline-flex items-center gap-1 text-refer-yellow hover:underline"
                >
                  <Mail size={13} />
                  {c.emailLink}
                </a>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
