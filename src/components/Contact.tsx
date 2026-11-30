import { FormEvent, useState } from "react";
import { Content, PROFILE } from "@/content/types";

interface Props {
  contact: Content["contact"];
  resumeLabel: string;
}

type Status = "idle" | "sending" | "sent" | "error";

function Field({ label, name, type = "text", textarea }: { label: string; name: string; type?: string; textarea?: boolean }) {
  const cls =
    "mt-3 w-full resize-none bg-transparent pb-3 text-lg outline-none placeholder:text-muted/50";
  return (
    <label className="block border-b border-ink/80 transition-colors focus-within:border-accent">
      <span className="eyebrow">{label}</span>
      {textarea ? (
        <textarea name={name} required rows={3} className={cls} />
      ) : (
        <input name={name} type={type} required className={cls} />
      )}
    </label>
  );
}

export default function Contact({ contact, resumeLabel }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const words = contact.title.replace(/\.$/, "");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/mail/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          mail: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="border-t hairline">
      <div className="container-x py-28 md:py-40">
        <div data-reveal>
          <p className="eyebrow">04 — {contact.eyebrow}</p>
          <h2 className="mt-6 text-[16vw] font-medium leading-[0.92] tracking-[-0.05em] lg:text-[8.5rem] xl:text-[9rem]">
            {words}
            <span className="text-accent">.</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-16 md:mt-20 lg:grid-cols-12 lg:gap-24">
          <div data-reveal className="flex flex-col gap-8 lg:col-span-5">
            <p className="text-pretty text-lg leading-relaxed text-muted md:text-xl">{contact.lead}</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="link-underline self-start break-all font-serif text-3xl italic md:text-[2.25rem] md:leading-tight lg:whitespace-nowrap lg:break-normal"
            >
              {PROFILE.email}&nbsp;→
            </a>
            <div className="flex flex-wrap gap-x-7 gap-y-2">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link-underline">GitHub ↗</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link-underline">LinkedIn ↗</a>
              <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="link-underline">{resumeLabel} (PDF) ↗</a>
            </div>
          </div>

          <form data-reveal onSubmit={onSubmit} className="flex flex-col gap-9 lg:col-span-7">
            <Field label={contact.name} name="name" />
            <Field label={contact.email} name="email" type="email" />
            <Field label={contact.message} name="message" textarea />
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="submit"
                disabled={status === "sending"}
                className="rounded-full bg-ink px-6 py-3 text-bg transition-colors hover:bg-accent disabled:opacity-60"
              >
                {status === "sending" ? contact.sending : `${contact.send} →`}
              </button>
              <p role="status" className={status === "error" ? "text-accent" : "text-muted"}>
                {status === "sent" && contact.success}
                {status === "error" && contact.error}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
