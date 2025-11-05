type Celebration = {
  nation: string;
  celebration: string;
  detail: string;
};

type TimelineEvent = {
  title: string;
  description: string;
};

const celebrations: Celebration[] = [
  {
    nation: "Netherlands",
    celebration: "Sinterklaasavond",
    detail:
      "On December 5, Sinterklaas sails into port and rides his white horse along rooftops, slipping sweets and small gifts into shoes left by the fire.",
  },
  {
    nation: "Italy",
    celebration: "Festa di San Nicola",
    detail:
      "Pilgrims converge on Bari to honor Nicholas' relics; fishermen line the harbor with lanterns while choirs accompany processions through candlelit streets.",
  },
  {
    nation: "Germany",
    celebration: "Nikolaustag",
    detail:
      "Polished boots outside the door brim with fruits, nuts, and chocolate on December 6, rewarding children who practiced kindness through Advent.",
  },
  {
    nation: "Greece",
    celebration: "Agios Nikolaos",
    detail:
      "Seafarers adorn boats with icons and lights, entrusting winter voyages to the patron who still calms storms and guides sailors safely home.",
  },
  {
    nation: "United States",
    celebration: "Santa Claus",
    detail:
      "Dutch settlers carried Nicholas' story to the New World where it mingled with frontier lore to shape Santa Claus, bearer of secret joy each Christmas Eve.",
  },
  {
    nation: "Serbia",
    celebration: "Slava of Sveti Nikola",
    detail:
      "Families celebrate their household saint by sharing festive bread, welcoming neighbors, and dedicating alms to those who struggle through the winter cold.",
  },
];

const timeline: TimelineEvent[] = [
  {
    title: "c. 280 · Birth in Patara",
    description:
      "Born in the Lycian port of Patara, Nicholas discovers early a faith that anchors compassion to action for the poor and oppressed.",
  },
  {
    title: "early 300s · Bishop of Myra",
    description:
      "As bishop he moves quietly through his city at night, delivering dowries, bread, and hope into homes that have lost their joy.",
  },
  {
    title: "325 · Council of Nicaea",
    description:
      "Tradition remembers Nicholas at Nicaea, courageously defending the mystery of Christ while standing beside the marginalized.",
  },
  {
    title: "343 · Passing into Glory",
    description:
      "Nicholas dies on December 6, and the faithful begin gathering at his tomb, telling stories of miracles and mercy that followed his prayers.",
  },
  {
    title: "1087 · Translation to Bari",
    description:
      "Sailors carry his relics to Bari, Italy, where a basilica rises as a beacon for mariners and pilgrims seeking refuge and blessing.",
  },
  {
    title: "Today · A Living Legacy",
    description:
      "Every culture reimagines Nicholas' secret gifts, inviting us to stitch peace, love, and goodwill into the fabric of our communities.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/40 via-amber-300/10 to-slate-950" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-28 pt-16 sm:px-10">
          <nav className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-amber-200/80">
            <span>Saint Nicholas · Patron of Secret Giving</span>
            <span className="hidden sm:block">Peace · Love · Goodwill</span>
          </nav>
          <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:items-center">
            <div className="space-y-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/50 bg-amber-200/10 px-5 py-2 text-[0.6rem] uppercase tracking-[0.4em] text-amber-100">
                The Joy of Selfless Giving
              </span>
              <h1 className="text-4xl font-semibold text-amber-100 sm:text-5xl lg:text-6xl">
                Saint Nicholas Inspires the World to Give in Secret
              </h1>
              <p className="max-w-xl text-lg text-slate-200/85 sm:text-xl">
                Across continents, Bishop Nicholas of Myra dedicated himself to hidden
                acts of mercy. His love for the poor, the vulnerable, and weary travelers still calls us to offer quiet kindness wherever it is needed most.
              </p>
              <div className="flex flex-wrap gap-4 text-[0.7rem] uppercase tracking-[0.3em] text-slate-900">
                <a
                  href="#traditions"
                  className="rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-200 px-6 py-3 font-semibold shadow-lg shadow-amber-300/30 transition hover:scale-105"
                >
                  Explore Traditions
                </a>
                <a
                  href="#legacy"
                  className="rounded-full border border-amber-200/60 px-6 py-3 font-semibold text-amber-200 transition hover:border-amber-100 hover:text-amber-50"
                >
                  Follow His Legacy
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-10 -top-10 h-60 w-60 rounded-full bg-amber-500/20 blur-3xl md:h-72 md:w-72" />
              <div className="absolute -bottom-16 right-10 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl" />
              <div className="relative rounded-3xl border border-amber-200/30 bg-white/5 p-6 shadow-[0_0_60px_-20px_rgba(251,191,36,0.7)] backdrop-blur md:p-10">
                <div className="grid gap-6 text-sm text-amber-50">
                  <p className="text-xs uppercase tracking-[0.4em] text-amber-200/80">
                    A Hearthside Blessing
                  </p>
                  <p className="text-xl">
                    “May the quiet gifts you leave in secret sow peace in every
                    home; may the hungry be fed, the lonely remembered, and joy follow your footsteps.”
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-amber-200/70">
                    Tradition Inspired by Saint Nicholas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 space-y-24 pb-24">
        <section className="mx-auto max-w-5xl px-6 sm:px-10">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-6">
              <h2 className="text-sm uppercase tracking-[0.35em] text-amber-300">
                Bishop of Hidden Mercy
              </h2>
              <p className="text-3xl font-semibold text-amber-100">
                Nicholas of Myra shared the treasures of his heart without ever seeking praise.
              </p>
              <p className="text-lg leading-relaxed text-slate-200/85">
                Born in the 3rd century in Patara of Lycia, Nicholas learned from his parents to love God and neighbor above all. Orphaned early, he inherited wealth and quietly distributed it to families crushed by poverty. As bishop, he defended the innocent, freed prisoners, and became guardian to sailors braving perilous seas.
              </p>
              <p className="text-lg leading-relaxed text-slate-200/85">
                His most cherished work unfolded in secrecy: dowries slipped through windows, loaves of bread placed beside doorways, and coins tucked into stockings hung to dry by the fire. His example invites us to love with the same courage and humility.
              </p>
            </div>
            <div className="space-y-6 rounded-3xl border border-amber-200/20 bg-amber-200/5 p-8 shadow-lg">
              <h3 className="text-sm uppercase tracking-[0.3em] text-amber-200">
                Pillars of His Witness
              </h3>
              <ul className="space-y-5 text-sm text-slate-200/80">
                <li>
                  <span className="font-semibold text-amber-100">Secret Charity:</span>{" "}
                  safeguarding dignity by giving without recognition.
                </li>
                <li>
                  <span className="font-semibold text-amber-100">Justice:</span>{" "}
                  defending the powerless and confronting oppression with grace.
                </li>
                <li>
                  <span className="font-semibold text-amber-100">Hospitality:</span>{" "}
                  opening his home to travelers, sailors, and children in need.
                </li>
                <li>
                  <span className="font-semibold text-amber-100">Prayer:</span>{" "}
                  rooting every act of compassion in unwavering faith.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          id="traditions"
          className="relative isolate overflow-hidden bg-gradient-to-b from-slate-950 via-amber-900/20 to-slate-950 py-24"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/30 to-transparent" />
          <div className="absolute left-[-10%] top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
          <div className="absolute right-[-18%] bottom-10 h-80 w-80 rounded-full bg-amber-300/10 blur-[100px]" />
          <div className="relative mx-auto max-w-6xl space-y-16 px-6 sm:px-10">
            <div className="space-y-6 text-center">
              <h2 className="text-sm uppercase tracking-[0.35em] text-amber-300">
                Traditions Across the Globe
              </h2>
              <p className="mx-auto max-w-3xl text-3xl font-semibold text-amber-100">
                Each culture shapes Saint Nicholas&apos; generosity into its own celebration of peace, love, and goodwill.
              </p>
              <p className="mx-auto max-w-2xl text-lg text-slate-200/80">
                Shoes filled with sweets, lantern-lit harbors, and stories shared by candlelight all whisper his message: give freely, protect the vulnerable, and let joy be contagious.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {celebrations.map((item) => (
                <article
                  key={item.nation}
                  className="group flex flex-col rounded-3xl border border-amber-200/20 bg-white/5 p-7 transition hover:border-amber-200/60 hover:bg-white/10"
                >
                  <h3 className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-200/80">
                    {item.nation}
                  </h3>
                  <p className="mt-3 text-xl font-semibold text-amber-50">
                    {item.celebration}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200/80">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="legacy"
          className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-10 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <div className="space-y-8">
            <h2 className="text-sm uppercase tracking-[0.35em] text-amber-300">
              A Timeline of Compassion
            </h2>
            <div className="space-y-6">
              {timeline.map((event) => (
                <div
                  key={event.title}
                  className="relative border-l border-amber-200/40 pl-8"
                >
                  <span className="absolute -left-3 top-1 h-3 w-3 rounded-full border border-amber-100/60 bg-amber-300/80 shadow-[0_0_0_4px_rgba(15,23,42,1)]" />
                  <h3 className="text-lg font-semibold text-amber-50">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-200/70">
                    {event.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-8 rounded-3xl border border-amber-200/20 bg-amber-200/5 p-8 shadow-lg">
            <h3 className="text-sm uppercase tracking-[0.35em] text-amber-200">
              Gifts for Today
            </h3>
            <div className="space-y-6 text-sm text-slate-200/80">
              <p>
                Celebrate Nicholas by weaving quiet generosity into daily life. Let his witness guide each act:
              </p>
              <ul className="space-y-4">
                <li>
                  <span className="font-semibold text-amber-100">Secret Giving:</span>{" "}
                  leave a needed gift without revealing your name.
                </li>
                <li>
                  <span className="font-semibold text-amber-100">Listening:</span>{" "}
                  offer time and presence to someone carrying a hidden burden.
                </li>
                <li>
                  <span className="font-semibold text-amber-100">Hospitality:</span>{" "}
                  welcome those far from home to share warmth and a meal.
                </li>
                <li>
                  <span className="font-semibold text-amber-100">Prayer:</span>{" "}
                  entrust the forgotten and the fearful to God with steadfast hope.
                </li>
              </ul>
              <p>
                Nicholas shows that generosity is a daily invitation to renew the world with peace, love, and goodwill.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 sm:px-10">
          <div className="rounded-3xl border border-amber-200/30 bg-gradient-to-br from-amber-400/20 via-amber-200/10 to-amber-400/5 p-10 text-center shadow-lg">
            <h2 className="text-sm uppercase tracking-[0.35em] text-amber-300">
              Carry the Light Forward
            </h2>
            <p className="mt-6 text-3xl font-semibold text-amber-100">
              “May every secret kindness sow peace, may every gift whisper love, and may goodwill encircle the earth.”
            </p>
            <p className="mt-8 text-sm text-slate-200/80">
              Begin your own Saint Nicholas tradition: leave a surprise meal, tuck a hopeful note into a neighbor’s mailbox, or support a charity that shelters the vulnerable.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-[0.7rem] uppercase tracking-[0.3em]">
              <a
                href="https://www.stnicholascenter.org/who-is-st-nicholas"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-300 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-amber-300/40 transition hover:bg-amber-200"
              >
                Learn More
              </a>
              <a
                href="https://www.catholic.org/saints/saint.php?saint_id=371"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-amber-200/60 px-6 py-3 font-semibold text-amber-100 transition hover:border-amber-100 hover:text-amber-50"
              >
                Support Charities
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-200/10 bg-slate-950/80 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 text-center text-[0.65rem] uppercase tracking-[0.3em] text-amber-200/70 sm:flex-row sm:justify-between">
          <p>Saint Nicholas · Patron of Children, Sailors, and Secret Givers</p>
          <p>Peace · Love · Goodwill to All</p>
        </div>
      </footer>
    </div>
  );
}
