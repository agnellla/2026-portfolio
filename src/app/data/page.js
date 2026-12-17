"use client";
import Link from "next/link";
import {
  ArrowLeft,
  FileSpreadsheet,
  Award,
  BookOpen,
  BarChart3,
  SearchCheck,
  Presentation,
  CheckCircle2,
  Database,
  ShieldCheck,
  Zap,
  Quote,
  FlaskConical,
  LifeBuoy,
  Flag,
  Scale,
  History,
  Languages,
  Plug,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, CountUp } from "../../components/motion";
import {
  BrowserShot,
  PhoneGallery,
  ModelDuel,
  ReplayGate,
  ReviewPipeline,
  Watermelon,
} from "../../components/ProjectWidgets";

const JUMP = [
  ["patch", "Patch"],
  ["careercopilot", "CareerCopilot"],
  ["apexstrategy", "ApexStrategy"],
  ["makanreview", "MakanReview"],
  ["watermelon", "AIESEC"],
];

export default function DataPage() {
  return (
    <main className="min-h-screen bg-slate-50 relative overflow-x-hidden selection:bg-purple-100 font-sans text-slate-800">
      <div
        className="absolute inset-0 z-0 opacity-[0.4]"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      ></div>
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-200/40 rounded-full blur-[100px] pointer-events-none fixed"></div>

      <div className="max-w-5xl mx-auto p-6 md:p-12 relative z-10">
        <div className="fixed top-6 left-6 z-50">
          <Link
            href="/"
            className="group flex items-center gap-2 bg-white/70 backdrop-blur-md border border-slate-200/50 px-5 py-2.5 rounded-full shadow-sm hover:shadow-md hover:bg-white transition-all duration-300"
          >
            <ArrowLeft size={18} className="text-slate-400 group-hover:text-purple-600 transition-colors" />
            <span className="text-sm font-bold text-slate-500 group-hover:text-slate-800 transition-colors">Dashboard</span>
          </Link>
        </div>

        {/* HEADER */}
        <div className="mb-10 pt-12">
          <h1 className="font-heading text-5xl md:text-6xl text-slate-900 mb-4">
            Data &amp; AI <span className="font-script text-purple-500">Builds</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl">
            The AI and data tools I’ve built, and the analysis work that came before them.
          </p>
        </div>

        {/* JUMP NAV */}
        <nav aria-label="Projects on this page" className="sticky top-4 z-40 mb-12 flex justify-center md:justify-start">
          <div className="flex flex-wrap gap-1.5 bg-white/80 backdrop-blur-md border border-slate-200/70 rounded-full p-1.5 shadow-sm">
            {JUMP.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-500 hover:bg-purple-600 hover:text-white transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </nav>

        <div className="mb-12">
          <h2 className="font-heading text-2xl text-slate-800 mb-6 flex items-center gap-2">
            <FileSpreadsheet className="text-purple-500" /> Case Studies
          </h2>

          <div className="flex flex-col gap-8">
            {/* ── PATCH ─────────────────────────────────────────────── */}
            <CaseCard
              id="patch"
              title="Patch"
              date="Oct 2026"
              badge="Live"
              tagline="Solo project · Next.js, TypeScript, Supabase, Gemini"
              intro="A semester planner for SMU students. You upload your syllabi and it lays out every deadline for the term. I built it on my own in about two weeks for the SMU BIA AI Lodge Hackathon 2026."
              steps={[
                {
                  icon: <Quote size={18} />,
                  tone: "orange",
                  title: "AI That Can’t Make Up a Deadline",
                  text: "For every deadline, the AI has to quote the exact line from the syllabus. My code checks that line is really there and works out the date itself from the SMU calendar. You confirm everything before it’s saved.",
                },
                {
                  icon: <FlaskConical size={18} />,
                  tone: "purple",
                  title: "Tested Before I Trusted It",
                  text: "On five test syllabi, it found every deadline and invented none. I also tried to trick it with hidden instructions, fake files and “write my essay” requests.",
                },
                {
                  icon: <LifeBuoy size={18} />,
                  tone: "green",
                  title: "Still Works When the AI Is Down",
                  text: "If the AI is slow or unavailable, it switches to a backup model, or to a simple planner that needs no AI at all. Personal details are removed before anything reaches the AI, and uploaded files are never stored.",
                },
              ]}
              links={[["Live App", "https://patch-proj.vercel.app"]]}
              right={
                <>
                  <PhoneGallery
                    screens={[
                      { src: "/projects/patch-welcome.webp", label: "Welcome", alt: "Patch welcome screen: Let’s map your term" },
                      { src: "/projects/patch-import-review.webp", label: "Check deadlines", alt: "Patch import review, where each deadline is confirmed" },
                      { src: "/projects/patch-garden.webp", label: "Habit garden", alt: "Patch habit garden" },
                      { src: "/projects/patch-focus-timer-running.webp", label: "Focus timer", alt: "Patch focus timer running" },
                    ]}
                  />
                  <Stats
                    items={[
                      [<CountUp key="a" to={0} />, "Invented Dates"],
                      [<CountUp key="b" to={5} suffix="/5" />, "Test Syllabi Passed"],
                      [<CountUp key="c" to={2} suffix=" wks" />, "Built Solo"],
                    ]}
                  />
                </>
              }
            />

            {/* ── CAREERCOPILOT ─────────────────────────────────────── */}
            <CaseCard
              id="careercopilot"
              title="CareerCopilot"
              date="Aug 2026 – now"
              badge="Live"
              tagline="Solo project · Next.js, PostgreSQL, Gemini, browser extension"
              intro="A job-search assistant. It finds roles that fit me and drafts a tailored resume and cover letter for each one, using only facts I’ve confirmed."
              steps={[
                {
                  icon: <Database size={18} />,
                  tone: "purple",
                  title: "Filters Jobs Before Spending on AI",
                  text: "Every night it checks company job boards and scores each posting with simple rules first. In testing it went through 806 postings and dropped about 90% without a single AI call. That’s why it costs about $0 a month to run.",
                },
                {
                  icon: <BarChart3 size={18} />,
                  tone: "blue",
                  title: "It Can’t Invent Experience",
                  text: "The AI only sees facts I’ve confirmed, and can reword them but not add to them. Employers, job titles and dates come straight from my records, and a checker flags any claim it can’t trace back.",
                },
                {
                  icon: <ShieldCheck size={18} />,
                  tone: "green",
                  title: "I Caught My Own Numbers Being Wrong",
                  text: "My first version undercounted interviews: if an application was rejected after an interview, the interview disappeared from the stats. I rebuilt the tracking so every stage an application reaches is kept.",
                },
              ]}
              links={[["Live App", "https://careercopilot-eta.vercel.app"]]}
              right={
                <>
                  <BrowserShot
                    src="/projects/careercopilot.webp"
                    url="careercopilot-eta.vercel.app"
                    href="https://careercopilot-eta.vercel.app"
                    alt="CareerCopilot landing page: Job applications that only say what’s true"
                  />
                  <Stats
                    items={[
                      [<CountUp key="a" to={26} />, "Decisions Recorded"],
                      [<CountUp key="b" to={327} />, "Automated Tests"],
                      [<CountUp key="c" to={0} prefix="$" />, "To Run Monthly"],
                    ]}
                  />
                  <div className="bg-white rounded-xl border border-slate-100 p-3">
                    <p className="text-[10px] text-slate-600 italic border-l-2 border-purple-300 pl-2">
                      <strong>The rule I built it on:</strong> if the facts don’t support a sentence, the honest answer is to leave it out.
                    </p>
                  </div>
                  <Honest>
                    It works, but <span className="font-bold text-slate-800">I can’t prove yet that it gets interviews.</span> The 327 tests show the code does what it should. So far, I’m the only person who has used it.
                  </Honest>
                </>
              }
            />

            {/* ── APEXSTRATEGY ──────────────────────────────────────── */}
            <CaseCard
              id="apexstrategy"
              title="ApexStrategy"
              date="Aug – Dec 2026"
              badge="Live"
              tagline="Solo project · Python, pandas, machine learning, simulation"
              intro="An F1 tool for the call a race engineer makes mid-race: pit now, or stay out? It simulates each option, ranks them by time and risk, and shows why."
              steps={[
                {
                  icon: <Scale size={18} />,
                  tone: "red",
                  title: "I Chose the Simpler Model, Because It Was Better",
                  text: "I tested a simple model against a more complex one (LightGBM) on 25,429 laps from 23 circuits. The simple one made smaller errors, and half the error on its worst race. The complex one was memorising races, so I used the simple one.",
                },
                {
                  icon: <History size={18} />,
                  tone: "amber",
                  title: "Tested on a Season It Had Never Seen",
                  text: "I built it on 2024 races and kept 2025 hidden for testing. It rebuilt 17 of 20 real races from 2024, and 13 of 20 from 2025. It only ever sees laps before the decision, so it can’t cheat by looking ahead.",
                },
                {
                  icon: <Flag size={18} />,
                  tone: "slate",
                  title: "Kept Only the Data That Mattered",
                  text: "Car telemetry took up most of the storage but didn’t help the decision, so I dropped it. That cut the data from 432 MB to about 1.2 MB per race.",
                },
              ]}
              links={[
                ["Live Site", "https://apexstrategy-proj.vercel.app"],
                ["GitHub", "https://github.com/agnellla/apexstrategy"],
              ]}
              right={
                <>
                  <BrowserShot
                    src="/projects/apexstrategy.webp"
                    url="apexstrategy-proj.vercel.app"
                    href="https://apexstrategy-proj.vercel.app"
                    alt="ApexStrategy: You’re on the pit wall, choose Box or Stay out"
                  />
                  <ModelDuel />
                  <ReplayGate />
                  <Honest>
                    It measures race time, not finishing position, so overtaking isn’t modelled yet. It only covers dry races, and it can’t predict safety cars.
                  </Honest>
                </>
              }
            />

            {/* ── MAKANREVIEW ───────────────────────────────────────── */}
            <CaseCard
              id="makanreview"
              title="MakanReview"
              date="Sep 2026"
              badge="Hackathon"
              tagline="Hackathon · Team of 3 · Python, AWS Bedrock"
              intro="Built with two teammates at the SimplifyNext hackathon. It reads a hawker stall’s reviews in four languages and sends the owner one weekly summary, with a suggested fix and draft replies."
              steps={[
                {
                  icon: <Plug size={18} />,
                  tone: "emerald",
                  title: "Got the Team Started on Day One",
                  text: "I set up the AI service (AWS Bedrock) for all three of us, and wrote the shared data format both teammates built on.",
                },
                {
                  icon: <Languages size={18} />,
                  tone: "blue",
                  title: "Built the Part That Reads Reviews",
                  text: "My agent turns reviews in English, Mandarin, Malay or Tamil into structured data, such as topic, dish and time of day. I tested it against a set of checked examples.",
                },
                {
                  icon: <Wrench size={18} />,
                  tone: "amber",
                  title: "Made the Pieces Work Together",
                  text: "I fixed mismatches between our three parts, and added an offline mode so the demo could run without AWS.",
                },
              ]}
              links={[["GitHub (team repo)", "https://github.com/chaithray2025-svg/simplify-hackathon-2026"]]}
              right={<ReviewPipeline />}
            />

            {/* ── AIESEC WATERMELON ─────────────────────────────────── */}
            <CaseCard
              id="watermelon"
              title="The Watermelon Effect"
              date="Feb – Jul 2025"
              tagline="People Analyst & Consultant Manager · AIESEC in Surabaya"
              steps={[
                {
                  icon: <BarChart3 size={18} />,
                  tone: "blue",
                  title: "Ran the Reporting for 110+ Members",
                  text: "I tracked performance and attendance across 9 departments, and wrote six monthly and two quarterly reports. On paper, everyone was hitting their targets.",
                },
                {
                  icon: <SearchCheck size={18} />,
                  tone: "amber",
                  title: "Asked What the Numbers Missed",
                  text: "The numbers showed results, not whether people could keep them up. When I talked to members, some of the best-performing departments turned out to be burning out their people.",
                },
                {
                  icon: <Presentation size={18} />,
                  tone: "green",
                  title: "Turned It Into Action",
                  text: "I briefed all 9 department heads and the president, each with advice and milestones for their own department.",
                },
              ]}
              right={
                <div className="w-full bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-inner flex flex-col gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Why the numbers weren’t enough</span>
                    <p className="font-heading text-xl text-slate-800 mt-1 leading-snug">One kind of team looks fine on a dashboard</p>
                  </div>
                  <Watermelon />
                  <p className="text-[11px] text-slate-600 italic border-l-2 border-red-300 pl-3 leading-relaxed">
                    Green on the outside, red on the inside. You only find these teams by talking to people.
                  </p>
                  <Stats
                    tone="white"
                    items={[
                      [<CountUp key="a" to={110} suffix="+" />, "Members"],
                      [<CountUp key="b" to={9} />, "Departments"],
                      [<CountUp key="c" to={8} />, "Reports"],
                    ]}
                  />
                </div>
              }
            />
          </div>
        </div>

        {/* ── LEARNING & CERTIFICATIONS ─────────────────────────────────── */}
        <Reveal className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 flex flex-col justify-between hover:border-purple-200 transition-colors">
            <div>
              <h3 className="font-heading text-2xl text-slate-800 mb-6 flex items-center gap-2">
                <Award className="text-purple-500" /> Certifications
              </h3>
              <ul className="space-y-6">
                <Cert name="Introduction to Strategy Consulting job simulation" org="BCG / Forage" date="Aug 2026" />
                <Cert name="Foundations of Data Science" org="Google / Coursera" date="Dec 2025" logo />
                <Cert name="Get Started with Python" org="Google / Coursera" date="Dec 2025" logo />
              </ul>
            </div>
          </div>

          <div className="bg-purple-50/50 rounded-[2.5rem] p-8 border border-purple-100 flex flex-col justify-between">
            <div>
              <h3 className="font-heading text-2xl text-slate-800 mb-4 flex items-center gap-2">
                <BookOpen className="text-purple-500" /> Current Focus
              </h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                In <strong>Year 2</strong> at SMU. This term: Algorithms and Programming, Web Application Development II, Business Process Analysis &amp; Solutioning, and Interaction Design and Prototyping.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Python", "pandas", "SQL", "PostgreSQL", "Monte Carlo simulation", "LightGBM", "AWS Bedrock"].map((s) => (
                  <span key={s} className="px-3 py-1 bg-white text-purple-600 text-xs font-bold rounded-lg border border-purple-100 shadow-sm hover:-translate-y-0.5 transition-transform">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-purple-200/50 space-y-2">
              <div className="flex items-center gap-2 text-xs text-purple-400 font-bold uppercase tracking-widest">
                <Zap size={14} className="text-purple-400" />
                Python and SQL in live projects
              </div>
              <div className="flex items-center gap-2 text-xs text-purple-400 font-bold uppercase tracking-widest">
                <CheckCircle2 size={14} /> Open to fintech, consulting and data internships
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}

/* ── building blocks ─────────────────────────────────────────────────── */

const TONES = {
  purple: "bg-purple-50 text-purple-600",
  blue: "bg-blue-50 text-blue-600",
  green: "bg-green-50 text-green-600",
  amber: "bg-amber-50 text-amber-600",
  orange: "bg-orange-50 text-orange-600",
  red: "bg-red-50 text-red-600",
  emerald: "bg-emerald-50 text-emerald-600",
  slate: "bg-slate-100 text-slate-600",
};

function CaseCard({ id, title, date, badge, tagline, intro, steps, links = [], right }) {
  return (
    <Reveal
      as="article"
      id={id}
      className="scroll-mt-24 group bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-purple-100 transition-shadow duration-500"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="font-heading text-3xl text-slate-800">{title}</h3>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-full font-bold uppercase tracking-wide">{date}</span>
            {badge && (
              <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-bold uppercase tracking-wide">{badge}</span>
            )}
          </div>
          <p className="text-xs font-bold tracking-widest text-purple-500 uppercase mb-6">{tagline}</p>
          {intro && <p className="text-slate-600 text-sm leading-relaxed mb-6">{intro}</p>}

          <ol className="space-y-6 relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-100" aria-hidden="true"></div>
            {steps.map((s) => (
              <li key={s.title} className="relative flex gap-4">
                <div className={`w-10 h-10 rounded-full ${TONES[s.tone]} flex items-center justify-center shrink-0 border-4 border-white shadow-sm z-10 transition-transform duration-300 group-hover:scale-110`}>
                  {s.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{s.title}</h4>
                  <p className="text-slate-500 text-sm mt-1">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map(([label, href], i) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    i === 0
                      ? "group/btn px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-purple-200/50 hover:bg-purple-600 transition-colors inline-flex items-center gap-1.5"
                      : "group/btn px-5 py-2.5 bg-white text-slate-700 border border-slate-200 rounded-xl text-sm font-bold hover:border-purple-300 hover:text-purple-600 transition-colors inline-flex items-center gap-1.5"
                  }
                >
                  {label}
                  <ArrowUpRight size={15} className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="w-full flex flex-col gap-4">{right}</div>
      </div>
    </Reveal>
  );
}

function Stats({ items, tone = "slate" }) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {items.map(([value, label]) => (
        <div key={label} className={`${tone === "white" ? "bg-white" : "bg-slate-50"} border border-slate-200 rounded-xl p-3 text-center`}>
          <p className="text-lg font-bold text-purple-600 tabular-nums">{value}</p>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mt-0.5">{label}</p>
        </div>
      ))}
    </div>
  );
}

function Honest({ children }) {
  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">What It Can’t Do Yet</p>
      <p className="text-sm text-slate-600 leading-relaxed">{children}</p>
    </div>
  );
}

function Cert({ name, org, date, logo }) {
  return (
    <li className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0 p-2">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="w-full h-full object-contain" alt="Google" />
        ) : (
          <Award size={20} className="text-purple-500" />
        )}
      </div>
      <div>
        <h4 className="font-bold text-slate-800 text-sm">{name}</h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-slate-500">{org}</span>
          <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">{date}</span>
        </div>
      </div>
    </li>
  );
}
