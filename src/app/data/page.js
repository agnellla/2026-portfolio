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
            Tools I built that check their own work, and the analysis that started it all.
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
              tagline="Solo build · AI semester planner · Next.js · TypeScript · Supabase · Gemini"
              intro="Upload a syllabus and get every deadline of the term as a walk along a path, in SMU week numbering. Built in about two weeks for the SMU BIA AI Lodge Hackathon 2026."
              steps={[
                {
                  icon: <Quote size={18} />,
                  tone: "orange",
                  title: "Every Deadline Comes With Its Quote",
                  text: "The model returns each deadline with a word-for-word quote from the syllabus. Code then checks the quote really is in the file, turns “Week 10 Fri” into a date from the official SMU calendar, and flags anything odd: TBA dates, recess weeks, weightings that don’t add up to 100%. Nothing is saved until the student confirms it.",
                },
                {
                  icon: <FlaskConical size={18} />,
                  tone: "purple",
                  title: "Measured, Then Attacked",
                  text: "On an evaluation set of five fictional syllabi it found every deadline, invented none and verified every quote. Then I tried to break it: prompt injection hidden in uploads, files that aren’t syllabi, spoofed file types and “write my essay” requests, which get study steps back instead.",
                },
                {
                  icon: <LifeBuoy size={18} />,
                  tone: "green",
                  title: "Planning Works Even When the AI Doesn’t",
                  text: "A chain of fallback models, a backup request sent after four seconds, and a template planner that needs no AI call at all. Emails and phone numbers are redacted before any AI call, files are never stored, and row-level security is the only way into the data.",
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
                      [<CountUp key="b" to={11} />, "Tables, all RLS"],
                      [<CountUp key="c" to={2} suffix=" wks" />, "Solo Build"],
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
              tagline="Solo build · AI job-search assistant · Next.js · PostgreSQL · Gemini · Browser extension · Scheduled ingestion"
              steps={[
                {
                  icon: <Database size={18} />,
                  tone: "purple",
                  title: "It Goes Looking, and Scores Before It Stores",
                  text: "Greenhouse, Lever and Ashby publish an open feed per company, so the app watches the boards I care about and checks them nightly. Three companies returned 806 live postings in testing. Scoring runs first, on plain deterministic code, so the ninety percent that were never relevant are discarded for free and the nightly sweep makes zero model calls.",
                },
                {
                  icon: <BarChart3 size={18} />,
                  tone: "blue",
                  title: "One Press, and It Cannot Invent",
                  text: "One button tailors a resume and writes a cover letter for the chosen role, then hands both back for approval. The model only ever sees short facts I have confirmed about myself, and may reorder and rephrase them but never add. Employers, titles, dates and schools go in straight from the database.",
                },
                {
                  icon: <ShieldCheck size={18} />,
                  tone: "green",
                  title: "The Metric That Was Quietly Backwards",
                  text: "My first funnel counted applications by their current status, so one that reached interview and was then rejected counted only as rejected. Nothing errored; the number was simply wrong. Stage counts now come from an append-only history table, and every rate excludes drafts.",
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
                      <strong>Design principle:</strong> “A refusal is a correct output, not a bug. If the evidence cannot support an answer, the honest response is to say so.”
                    </p>
                  </div>
                  <Honest>
                    It works, but <span className="font-bold text-slate-800">I can’t yet tell you it helps.</span> The 327 tests prove the scoring maths, the fabrication checker and the metric definitions are right, not that any of it gets someone an interview. So far only I have used it.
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
              tagline="Solo build · F1 pit-strategy engine · Python · pandas · LightGBM · Monte Carlo · Next.js"
              intro="A race engineer has seconds to decide: pit now, or stay out? This engine plays out every legal pit plan from the current race state, ranks them on expected time and on risk, and explains each call with parts that add up to the headline number."
              steps={[
                {
                  icon: <Scale size={18} />,
                  tone: "red",
                  title: "The Simpler Model Won",
                  text: "I tested a linear pace model against LightGBM with leave-one-race-out validation across 23 circuits and 25,429 laps. The linear model had lower error, half the worst-case error and steadier results. The boosted trees were memorising races, so I shipped the simpler one.",
                },
                {
                  icon: <History size={18} />,
                  tone: "amber",
                  title: "Tested on a Season It Never Saw",
                  text: "Trained on 2024, with 2025 held out and a test that enforces it. Before it may recommend anything, the simulator has to rebuild real races from a mid-race state. Every race state is built only from laps before the decision, so it can’t peek ahead.",
                },
                {
                  icon: <Flag size={18} />,
                  tone: "slate",
                  title: "Only the Data That Matters",
                  text: "Car telemetry made up most of the cache and added nothing to lap-level strategy, so I dropped it: from 432 MB to about 1.2 MB per race. I also left out a tyre-life model, because it would be circular inside an engine that recommends pit laps.",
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
                    It works in race time, not positions, so overtaking and traffic aren’t modelled yet. Dry races only, and safety cars are an assumption you supply, never a forecast.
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
              tagline="SimplifyNext hackathon · Team of 3 · AWS Bedrock · Python · Pydantic · LangGraph"
              intro="An AI helper for a hawker stall owner. Reviews go in, in four languages; the owner gets one weekly brief with a specific fix and reply drafts to approve. I built the first agent and the shared foundations."
              steps={[
                {
                  icon: <Plug size={18} />,
                  tone: "emerald",
                  title: "Unblocked the Team on Day One",
                  text: "I set up AWS Bedrock for all three of us, working around an account policy that blocked cross-region model IDs, and wrote the data contract (SCHEMA.md) that both teammates built their agents against.",
                },
                {
                  icon: <Languages size={18} />,
                  tone: "blue",
                  title: "Built the Multilingual Extraction Agent",
                  text: "Claude 3 Haiku on Bedrock turns free-text reviews into structured records checked by Pydantic models, using a controlled topic vocabulary. I tested it against a golden set and edge-case reviews.",
                },
                {
                  icon: <Wrench size={18} />,
                  tone: "amber",
                  title: "Made It Run End to End",
                  text: "I fixed region, model and vocabulary mismatches between the agents, and added lazy Bedrock clients with an offline fallback so the demo runs even without AWS.",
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
              tagline="People Analyst & Consultant Manager · AIESEC in Surabaya · 110+ members · 9 departments"
              steps={[
                {
                  icon: <BarChart3 size={18} />,
                  tone: "blue",
                  title: "Owned the Reporting for 110+ Members",
                  text: "Attendance and performance across 9 departments, six monthly and two quarterly reports over one term. Read on its own, the dashboard showed a healthy organisation hitting its targets.",
                },
                {
                  icon: <SearchCheck size={18} />,
                  tone: "amber",
                  title: "Went and Got the Missing Variable",
                  text: "The KPIs measured output. Nothing measured whether the output held. So I asked the members directly, and some of the strongest departments on paper turned out to be the ones running hardest on their own people.",
                },
                {
                  icon: <Presentation size={18} />,
                  tone: "green",
                  title: "Briefed Every Department Head, and the President",
                  text: "A finding nobody owns changes nothing. I took it to each of the 9 department heads and to the president, with advice written for that department and milestones they could actually implement.",
                },
              ]}
              right={
                <div className="w-full bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-inner flex flex-col gap-4">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Two questions, two sources</span>
                    <p className="font-heading text-xl text-slate-800 mt-1 leading-snug">Only one quadrant is invisible on a dashboard</p>
                  </div>
                  <Watermelon />
                  <p className="text-[11px] text-slate-600 italic border-l-2 border-red-300 pl-3 leading-relaxed">
                    Three of these show up in the reporting on their own. The fourth looks exactly like the healthy one until you ask the members, which is why the qualitative half was not optional.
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
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">What I Haven’t Shown</p>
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
