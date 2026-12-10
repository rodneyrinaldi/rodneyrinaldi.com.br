import { ArrowButton } from "@/components/ui/ArrowButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon, type IconName } from "@/components/ui/Icon";
import { contact } from "@/lib/content/home";
import { author, bare } from "@/lib/site";
import styles from "./Contact.module.css";

type Channel = { label: string; href: string; icon: IconName };

/** Two doors, one per subject, and other channels. Channels without an address are not shown. */
export function Contact() {
  const channels: Channel[] = [
    { label: contact.talks.label, href: contact.talks.href, icon: "heart" },
    { label: "GitHub", href: author.github, icon: "github" },
    ...(author.linkedin ? [{ label: "LinkedIn", href: author.linkedin, icon: "linkedin" as const }] : []),
    ...(author.email ? [{ label: "E-mail", href: `mailto:${author.email}`, icon: "mail" as const }] : []),
  ];

  return (
    <section id="contato" data-nav="contato" className={`section tint-sm ${styles.contact}`}>
      <div className="wrap">
        <Eyebrow reveal>{contact.eyebrow}</Eyebrow>
        <h2 className="h2 rv">
          {contact.title[0]} <span className="law">{contact.title[1]}</span>
        </h2>
        <p className="lead rv">{contact.lead}</p>
        <div className={styles.doors}>
          <a className={`${styles.door} ${styles.law} rv`} href={contact.law.href} rel="noopener">
            <span className={styles.top}>
              <span className={styles.badge}>
                <Icon name="pen" />
              </span>
              <ArrowButton />
            </span>
            <strong>{contact.law.title}</strong>
            <span className={styles.text}>{contact.law.text}</span>
            <span className={styles.domain}>{bare(contact.law.href)}</span>
          </a>
          <a className={`${styles.door} ${styles.dev} rv`} href={contact.dev.href} rel="noopener">
            <span className={styles.top}>
              <span className={styles.badge}>
                <Icon name="code" />
              </span>
              <ArrowButton tone="green" />
            </span>
            <strong>{contact.dev.title}</strong>
            <span className={styles.text}>{contact.dev.text}</span>
            <span className={styles.domain}>{bare(contact.dev.href)}</span>
          </a>
        </div>
        <div className={`${styles.channels} rv`}>
          <span>{contact.channelsLabel}</span>
          {channels.map((c) => (
            <a key={c.label} href={c.href} rel="noopener">
              <Icon name={c.icon} />
              {c.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
