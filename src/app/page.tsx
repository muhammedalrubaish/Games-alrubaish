import Image from "next/image";
import gamesData from "@/data/games.json";
import styles from "./hub.module.css";

// Re-check "coming soon" games every 5 minutes (ISR) and flip them to live automatically.
export const revalidate = 300;

type Game = {
  id: string;
  name: string;
  tagline: string;
  players: string;
  url: string;
  checkUrl?: string;
  icon: string;
  colors: string[];
  tag?: string;
  status: "live" | "soon";
};

async function isUp(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(4000), next: { revalidate: 300 } });
    return res.ok;
  } catch {
    return false;
  }
}

async function resolveGames(): Promise<Game[]> {
  const list = gamesData as Game[];
  return Promise.all(
    list.map(async (g) => {
      if (g.status === "soon" && g.checkUrl) {
        return { ...g, status: (await isUp(g.checkUrl)) ? ("live" as const) : ("soon" as const) };
      }
      return g;
    })
  );
}

export default async function Home() {
  const games = await resolveGames();
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <Image src="/icons/icon-192.png" alt="" width={72} height={72} className={styles.logo} priority />
        <h1>ألعاب محمد الربيش</h1>
        <p>ألعاب الشلة في مكان واحد — افتح، وزّع، والعب.</p>
      </header>

      <section className={styles.grid} aria-label="قائمة الألعاب">
        {games.map((g) => {
          const live = g.status === "live";
          const external = g.url.startsWith("http");
          return (
            <article
              key={g.id}
              className={`${styles.card} ${live ? "" : styles.soon}`}
              style={{ ["--c1" as string]: g.colors[0], ["--c2" as string]: g.colors[1], ["--ac" as string]: g.colors[2] }}
            >
              <div className={styles.cover}>
                <Image src={g.icon} alt={`شعار ${g.name}`} width={96} height={96} className={styles.icon} unoptimized={g.icon.endsWith(".svg")} />
                {g.tag && live && <span className={styles.tag}>{g.tag}</span>}
                {!live && <span className={`${styles.tag} ${styles.soonTag}`}>قريباً</span>}
              </div>
              <div className={styles.body}>
                <h2>{g.name}</h2>
                <p>{g.tagline}</p>
                <div className={styles.meta}>👥 {g.players}</div>
                {live ? (
                  <a className={styles.play} href={g.url} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    العب الحين
                  </a>
                ) : (
                  <span className={`${styles.play} ${styles.disabled}`} aria-disabled="true">قريباً</span>
                )}
              </div>
            </article>
          );
        })}
      </section>

      <footer className={styles.foot}>
        صُنعت بحب · محمد الربيش
        <br />
        <a href="https://x.com/m_alrubaish" target="_blank" rel="noopener noreferrer" dir="ltr" style={{ color: "inherit", textDecoration: "none", opacity: 0.85 }}>@m_alrubaish</a>
      </footer>
    </main>
  );
}
