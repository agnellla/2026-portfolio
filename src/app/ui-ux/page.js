"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import Image from "next/image";
import { Reveal } from "../../components/motion";

export default function UiUxPage() {
  const [lightboxSrc, setLightboxSrc] = useState(null);

  const projects = [
    {
      title: "Patch",
      type: "AI Semester Planner",
      role: "Solo Designer & Developer",
      date: "Oct 2026",
      star: [
        {
          label: "Situation",
          text: "Students juggle deadlines from every module at once. Most planner apps answer with streaks, guilt or a paywall.",
        },
        {
          label: "Task",
          text: "For the SMU BIA AI Lodge Hackathon 2026, I wanted a planner that feels calm and gets the deadlines right.",
        },
        {
          label: "Action",
          text: "I read 138 low-rated App Store reviews of six planner apps (49 complained about paywalls). Then I planned the product and its design system before building. Your term becomes a walk along a path, with friendly vegetable characters, a habit garden and a focus timer. No streaks.",
        },
        {
          label: "Result",
          text: "I designed and built it on my own in about two weeks, and it’s live. Colours are checked for readability, and you confirm every deadline the AI finds.",
        },
      ],
      phones: [
        "/projects/patch-welcome.webp",
        "/projects/patch-garden.webp",
        "/projects/patch-focus-timer-running.webp",
      ],
      link: "https://patch-proj.vercel.app",
      tools: ["Design System", "UX Spec", "User Research"],
    },
    {
      title: "Schematics 2025",
      type: "Event Website",
      role: "UI/UX Staff",
      date: "May 2025",
      star: [
        {
          label: "Situation",
          text: "Schematics is a big yearly tech event run by the Informatics department at ITS, my university in Indonesia. I was on the UI/UX team for its 2025 website.",
        },
        {
          label: "Task",
          text: "I designed the key pages: the homepage, the merch shop, the webinar page and sign-in.",
        },
        {
          label: "Action",
          text: "I worked within the event's existing brand, asked the graphic design team for custom illustrations, and revised my pages with the senior designers.",
        },
        {
          label: "Result",
          text: "Designed 6 pages in Figma and handed them to the developers to build.",
        },
      ],
      
      images: [
        "/ui-ux/schematics-1.png",
        "/ui-ux/schematics-2.png",
        "/ui-ux/schematics-3.png",
      ],
      tools: ["Figma", "Visual Hierarchy", "Prototyping"],
    },
    {
      title: "Study Buddy",
      type: "Productivity App Concept",
      role: "UI/UX Designer",
      date: "Oct 2024",
      star: [
        {
          label: "Situation",
          text: "A team UI/UX competition about education.",
        },
        {
          label: "Task",
          text: "We had to design a web app from scratch that helps students study better.",
        },
        {
          label: "Action",
          text: "I led the research into what students struggle with, then designed 6 screens: a dashboard, tasks, learning modules and a calendar.",
        },
        {
          label: "Result",
          text: "A clickable, high-detail prototype. People who tested it said it was easy to find their way around.",
        },
      ],
      videoSrc: "/ui-ux/study-buddy.mp4",
      tools: ["Mobile Design", "User Research", "Usability Testing"],
    },
    {
      title: "Sang Demonstran",
      type: "Theatrical Play Site",
      role: "Lead UI/UX Designer",
      date: "Mar 2024",
      star: [
        {
          label: "Situation",
          text: "My high school staged a play, Sang Demonstran: Gie, and it needed a website.",
        },
        {
          label: "Task",
          text: "Build a site with the play's details and a blog where the cast could share their rehearsals.",
        },
        {
          label: "Action",
          text: "I planned the pages with the team, drew the visuals in Illustrator and mocked up the layout before the developers built it.",
        },
        {
          label: "Result",
          text: "The site went live, with information for the audience and a blog for the cast.",
        },
      ],
      videoSrc: "/ui-ux/sang-demo.mp4",
      tools: ["Adobe Illustrator", "User Flow", "Wireframing"],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-x-hidden selection:bg-blue-100 font-sans text-slate-800">
      <div
        className="absolute inset-0 z-0 opacity-[0.4]"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      ></div>
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[100px] pointer-events-none fixed"></div>

      <div className="max-w-6xl mx-auto p-6 md:p-12 relative z-10">
        <div className="fixed top-6 left-6 z-50">
          <Link
            href="/"
            className="group flex items-center gap-2 bg-white/70 backdrop-blur-md border border-slate-200/50 px-5 py-2.5 rounded-full shadow-sm hover:shadow-md hover:bg-white transition-all duration-300"
          >
            <ArrowLeft
              size={18}
              className="text-slate-400 group-hover:text-blue-600 transition-colors"
            />
            <span className="text-sm font-bold text-slate-500 group-hover:text-slate-800 transition-colors">
              Dashboard
            </span>
          </Link>
        </div>

        <div className="mb-12 pt-12">
          <h1 className="font-heading text-5xl md:text-6xl text-slate-900 mb-4">
            UI/UX <span className="font-script text-blue-500">Gallery</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl">
            A visual walkthrough of my interface designs and problem-solving
            process.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              onViewFull={(src) => setLightboxSrc(src)}
            />
          ))}
        </div>

        <div className="mt-24 text-center pb-12">
          <p className="font-script text-3xl text-slate-400 mb-4">
            Like what you see?
          </p>
          <a
            href="mailto:agnella.a.2025@computing.smu.edu.sg"
            className="inline-block px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-200/50"
          >
            Hire Me for UI/UX
          </a>
        </div>
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setLightboxSrc(null)}
        >
          <button className="absolute top-8 right-8 text-white/80 hover:text-white transition-colors bg-white/10 p-2 rounded-full">
            <X size={32} />
          </button>

          <div className="relative w-full h-full max-w-6xl max-h-[90vh]">
            <Image
              src={lightboxSrc}
              alt="Full View"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </main>
  );
}

function ProjectCard({ project, onViewFull }) {
  const [currentImgSlide, setCurrentImgSlide] = useState(0);

  const [textStep, setTextStep] = useState(0);

  useEffect(() => {
    if (!project.images) return;
    const timer = setInterval(() => {
      setCurrentImgSlide((prev) => (prev + 1) % project.images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [project.images]);

  const nextText = () =>
    setTextStep((prev) => (prev + 1) % project.star.length);
  const prevText = () =>
    setTextStep(
      (prev) => (prev - 1 + project.star.length) % project.star.length,
    );

  return (
    <Reveal className="group relative bg-white rounded-[3rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-50 transition-shadow duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div className="order-2 lg:order-1 flex flex-col justify-center h-full">
          <div className="mb-2">
            <span className="text-blue-500 font-bold tracking-widest text-xs uppercase mb-2 block">
              {project.type}
            </span>
            <h3 className="font-heading text-4xl text-slate-900 leading-tight mb-2">
              {project.title}
            </h3>

            <div className="flex items-center gap-3">
              <span className="inline-block bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded font-bold uppercase tracking-wider">
                {project.role}
              </span>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                {project.date}
              </span>
            </div>
          </div>

          <div className="w-12 h-1 bg-blue-100 rounded-full my-5"></div>

          <div className="relative min-h-[160px] mb-6 bg-blue-50/50 border border-blue-100 rounded-2xl p-6 pb-12">
            <div className="flex items-center justify-between mb-3">
              <span
                className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-colors duration-300
                        ${
                          textStep === 0
                            ? "bg-blue-200 text-blue-700"
                            : textStep === 1
                              ? "bg-purple-200 text-purple-700"
                              : textStep === 2
                                ? "bg-orange-200 text-orange-700"
                                : "bg-green-200 text-green-700"
                        }
                    `}
              >
                {project.star[textStep].label}
              </span>

              <div className="flex gap-1">
                <button
                  onClick={prevText}
                  className="p-1.5 rounded-full bg-white hover:bg-blue-200 text-slate-400 hover:text-blue-700 transition-colors shadow-sm"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={nextText}
                  className="p-1.5 rounded-full bg-white hover:bg-blue-200 text-slate-400 hover:text-blue-700 transition-colors shadow-sm"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed animate-[fadeIn_0.5s_ease-out]">
              {project.star[textStep].text}
            </p>

            <div className="absolute bottom-6 left-6 flex gap-1 mt-4">
              {project.star.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1 rounded-full transition-all duration-300 ${idx === textStep ? "w-6 bg-blue-400" : "w-2 bg-blue-200"}`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 bg-white text-slate-500 text-[10px] font-bold rounded-full border border-slate-200 shadow-sm uppercase"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="order-1 lg:order-2 relative w-full aspect-video rounded-[2rem] overflow-hidden bg-slate-200 border border-slate-200 group-hover:scale-[1.02] transition-transform duration-500 shadow-inner group/media cursor-pointer">
          {project.videoSrc && (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={project.videoSrc} type="video/mp4" />
            </video>
          )}

          {project.phones && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live`}
              className="group/phones absolute inset-0 flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-100"
            >
              {project.phones.map((src, idx) => {
                const spread = ["-rotate-6 -translate-x-[85%] group-hover/phones:-translate-x-[110%] group-hover/phones:-rotate-[10deg]", "z-10 -translate-y-1 group-hover/phones:-translate-y-3", "rotate-6 translate-x-[85%] group-hover/phones:translate-x-[110%] group-hover/phones:rotate-[10deg]"][idx];
                return (
                  <div
                    key={src}
                    className={`absolute w-[26%] max-w-[150px] rounded-[1.4rem] bg-slate-900 p-1.5 shadow-xl transition-transform duration-500 ease-out ${spread}`}
                  >
                    <div className="relative w-full overflow-hidden rounded-[1.1rem]" style={{ aspectRatio: "860/1800" }}>
                      <Image src={src} alt={`${project.title} screen ${idx + 1}`} fill sizes="150px" className="object-cover object-top" />
                    </div>
                  </div>
                );
              })}
              <span className="absolute bottom-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 opacity-0 translate-y-2 group-hover/phones:opacity-100 group-hover/phones:translate-y-0 transition-all duration-300">
                Open the live app ↗
              </span>
            </a>
          )}

          {project.images && (
            <div
              className="w-full h-full relative"
              onClick={() => onViewFull(project.images[currentImgSlide])}
            >
              {project.images.map((img, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    idx === currentImgSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    fill
                    className="object-cover object-top"
                  />
                </div>
              ))}

              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/media:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2 transform translate-y-4 group-hover/media:translate-y-0 transition-transform duration-300">
                  <Maximize2 size={16} className="text-blue-600" />
                  View Full Image
                </span>
              </div>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-0 w-full flex justify-center gap-2 z-10 pointer-events-none">
                {project.images.map((_, idx) => (
                  <div
                    key={idx}
                    className={`w-2 h-2 rounded-full transition-all shadow-sm ${
                      idx === currentImgSlide
                        ? "bg-blue-600 w-4"
                        : "bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}
