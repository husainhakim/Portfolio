"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  Mail,
  FileText,
  Terminal,
  Folder,
  ArrowUpRight,
  Copy,
  Check,
  Search,
  Layers,
  ShieldCheck,
  TrendingUp,
  Radar,
  Activity,
  Award,
  Lock,
  BookOpen,
} from "lucide-react";

function GithubIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function XIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
import { usePortfolioView } from "@/context/PortfolioViewContext";
import { PROFILE_DATA } from "@/data/profileData";
import { EXPERIENCE_DATA } from "@/data/experienceData";
import { PROJECTS_DATA } from "@/data/projectsData";
import { SKILLS_DATA } from "@/data/skillsData";
import { WRITEUPS_DATA } from "@/data/writeupsData";
import { BLOGS_DATA } from "@/data/blogsData";
import { BrandMark } from "@/components/ui/BrandMark";
import { EditorialCursor } from "@/components/recruiter/EditorialCursor";
import styles from "./RecruiterPortfolio.module.css";

type ArchiveFilter = "ALL" | "SECURITY TOOLS" | "NETWORK & IDS" | "WRITEUPS" | "BLOGS";

export function RecruiterPortfolio() {
  const { selectView } = usePortfolioView();
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>("ALL");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const primaryExp = EXPERIENCE_DATA[0];
  const primaryEdu = PROFILE_DATA.education[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_DATA.email}`;
    }
  };

  const archiveItems = useMemo(() => {
    const projectItems = PROJECTS_DATA.map((p) => ({
      id: p.id,
      kind:
        p.category === "Network Security"
          ? ("NETWORK & IDS" as const)
          : ("SECURITY TOOLS" as const),
      badge: p.category,
      title: p.name,
      meta: `${p.date} • ${p.technologies.slice(0, 2).join(" / ")}`,
      summary: p.tagline,
      primaryUrl: p.demoUrl || p.githubUrl,
      primaryLabel: p.demoUrl ? "Live Demo" : "GitHub",
      secondaryUrl: p.githubUrl,
      previewImage: p.previewImage,
    }));

    const writeupItems = WRITEUPS_DATA.slice(0, 4).map((w) => ({
      id: w.id,
      kind: "WRITEUPS" as const,
      badge: `Writeup • ${w.difficulty}`,
      title: w.title,
      meta: `${w.readTime} • ${w.targetSystem}`,
      summary: w.summary,
      primaryUrl: undefined,
      primaryLabel: "Read in OS",
      secondaryUrl: undefined,
      previewImage: undefined,
    }));

    const blogItems = BLOGS_DATA.slice(0, 4).map((b) => ({
      id: b.id,
      kind: "BLOGS" as const,
      badge: `Article • ${b.readTime}`,
      title: b.title,
      meta: b.topics.slice(0, 2).join(" • "),
      summary: b.summary,
      primaryUrl: b.mediumUrl,
      primaryLabel: b.mediumUrl ? "Medium" : "Read in OS",
      secondaryUrl: undefined,
      previewImage: undefined,
    }));

    const combined = [...projectItems, ...writeupItems, ...blogItems];
    if (activeFilter === "ALL") {
      return combined.slice(0, 8);
    }
    return combined.filter((item) => item.kind === activeFilter);
  }, [activeFilter]);

  return (
    <div className={styles.recruiterRoot}>
      <EditorialCursor />
      {/* ==================== TOP NAVIGATION ==================== */}
      <header className={styles.navBar}>
        <div className={styles.navInner}>
          <a href="#top" className={styles.navBrand}>
            <BrandMark size={18} color="#111111" />
            <span>{PROFILE_DATA.name}</span>
          </a>

          <nav className={styles.navLinks} aria-label="Recruiter portfolio sections">
            <a href="#impact" className={styles.navLink}>
              Impact
            </a>
            <a href="#case-studies" className={styles.navLink}>
              Case Studies
            </a>
            <a href="#skills" className={styles.navLink}>
              Skills
            </a>
            <a href="#contact" className={styles.navLink}>
              Contact
            </a>
          </nav>

          <div className={styles.navActions}>
            <a
              href={PROFILE_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.navResumeBtn}
            >
              <FileText size={13} />
              <span>Resume</span>
            </a>
            <button
              type="button"
              onClick={() => selectView("filesystem")}
              className={styles.navSwitchBtn}
              title="Switch to interactive Filesystem & CLI View"
            >
              <Terminal size={13} />
              <span>Filesystem View</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================== HERO SECTION ==================== */}
      <section id="top" className={styles.heroSection}>
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft}>
              <span className={`${styles.scriptAccent} ${styles.heroScript}`}>
                Cybersecurity &amp; Backend
              </span>
              <h1 className={`${styles.displayHeading} ${styles.heroTitle}`}>PORTFOLIO</h1>
              <p className={styles.heroTagline}>
                B.Tech Computer Science student at ITM Skills University building offensive &amp;
                defensive security tools, network telemetry appliances, and high-scale Node.js
                backend systems.
              </p>

              <div className={styles.heroCtaRow}>
                <a href="#contact" className={styles.primaryPillBtn}>
                  Let&apos;s Connect
                </a>
                <a
                  href={PROFILE_DATA.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryPillBtn}
                >
                  <FileText size={15} />
                  <span>View Resume PDF</span>
                </a>
              </div>

              <div className={styles.socialRow} aria-label="Social and profile links">
                <a
                  href={PROFILE_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="GitHub Profile"
                  title="GitHub"
                >
                  <GithubIcon size={17} />
                </a>
                <a
                  href={PROFILE_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                >
                  <LinkedinIcon size={17} />
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className={styles.socialIconBtn}
                  aria-label="Email Husain Hakim"
                  title={PROFILE_DATA.email}
                >
                  <Mail size={17} />
                </a>
                <a
                  href={PROFILE_DATA.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconBtn}
                  aria-label="Medium Articles"
                  title="Medium"
                >
                  <BookOpen size={17} />
                </a>
              </div>
            </div>

            <div className={styles.heroRight}>
              <div className={styles.heroPortraitStage}>
                <div className={`${styles.floatingFolder} ${styles.folderTopLeft}`} data-cursor="interactive">
                  <Folder size={13} />
                  <span>projects/</span>
                </div>
                <div className={`${styles.floatingFolder} ${styles.folderTopRight}`} data-cursor="interactive">
                  <Folder size={13} />
                  <span>writeups/</span>
                </div>
                <div className={`${styles.floatingFolder} ${styles.folderBotLeft}`} data-cursor="interactive">
                  <Folder size={13} />
                  <span>experience/</span>
                </div>
                <div className={`${styles.floatingFolder} ${styles.folderBotRight}`} data-cursor="interactive">
                  <FileText size={13} />
                  <span>resume.pdf</span>
                </div>

                <div className={styles.windowFrame}>
                  <div className={`${styles.windowHeader} ${styles.windowHeaderSky}`}>
                    <div className={styles.windowDots} aria-hidden="true">
                      <span className={`${styles.dot} ${styles.dotRed}`} />
                      <span className={`${styles.dot} ${styles.dotYellow}`} />
                      <span className={`${styles.dot} ${styles.dotGreen}`} />
                    </div>
                    <span className={styles.windowTitle}>husain_hakim.jpg</span>
                  </div>
                  <div className={styles.portraitImgWrap}>
                    <Image
                      src={PROFILE_DATA.avatarUrl}
                      alt="Husain Hakim portrait"
                      width={380}
                      height={410}
                      priority
                      className={styles.portraitImg}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.nameTagBadge}>
                <span>{PROFILE_DATA.name}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT / INTRO SECTION ==================== */}
      <section className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <div className={`${styles.windowFrame} ${styles.aboutDossierFrame}`}>
              <div className={`${styles.windowHeader} ${styles.windowHeaderDark}`}>
                <div className={styles.windowDots} aria-hidden="true">
                  <span className={`${styles.dot} ${styles.dotRed}`} />
                  <span className={`${styles.dot} ${styles.dotYellow}`} />
                  <span className={`${styles.dot} ${styles.dotGreen}`} />
                </div>
                <span className={styles.windowTitle}>about_me.md</span>
              </div>
              <div className={styles.aboutDossierBody}>
                <div className={styles.dossierStatusPill}>{PROFILE_DATA.statusLine}</div>

                <div className={styles.dossierSectionLabel}>Core Security Pillars</div>
                <ul className={styles.dossierPillarsList}>
                  {PROFILE_DATA.corePillars.map((pillar, idx) => (
                    <li key={pillar} className={styles.dossierPillarItem}>
                      <span className={styles.dossierIndex}>0{idx + 1}</span>
                      <span>{pillar}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.dossierFooterStrip}>
                  <span>@{PROFILE_DATA.handle}</span>
                  <span>{PROFILE_DATA.location}</span>
                </div>
              </div>
            </div>

            <div>
              <span className={`${styles.scriptAccent} ${styles.aboutGreeting}`}>
                Hi, I&apos;m Husain!
              </span>
              <p className={styles.aboutBio}>{PROFILE_DATA.summary}</p>
              <p className={styles.aboutBio}>
                Alongside security research, I completed{" "}
                <strong>10 continuous months of production backend engineering</strong> across{" "}
                <strong>3 consecutive contracts at LetsUpgrade Edtech</strong>—migrating 30+
                MongoDB Atlas triggers into Node.js event-driven workers (~95% compute cost
                reduction) and maintaining 300+ REST APIs across 10M+ documents.
              </p>

              <div className={styles.aboutHighlights}>
                <span className={styles.aboutPill}>{PROFILE_DATA.location}</span>
                <span className={styles.aboutPill}>B.Tech CSE (2023–2027)</span>
                <span className={styles.aboutPill}>3× Contract Renewals</span>
                <span className={styles.aboutPill}>₹6.85L+ Hackathon Organizer</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.logoBar} data-cursor-surface="dark">
          <div className={styles.logoBarInner}>
            <span className={styles.logoBarItem}>LetsUpgrade</span>
            <span className={styles.logoBarItem}>ITM Skills University</span>
            <span className={styles.logoBarItem}>Node.js</span>
            <span className={styles.logoBarItem}>Python • FastAPI</span>
            <span className={styles.logoBarItem}>MongoDB Atlas</span>
            <span className={styles.logoBarItem}>OWASP &amp; Burp</span>
          </div>
        </div>
      </section>

      {/* ==================== METRICS / IMPACT DASHBOARD ==================== */}
      <section id="impact" className={styles.metricsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <h2 className={`${styles.displayHeading} ${styles.sectionTitleLg}`}>
              IMPACT &amp; TELEMETRY
            </h2>
          </div>

          <div className={styles.metricsTopGrid}>
            {/* Donut Chart Card */}
            <div className={styles.metricCard}>
              <div className={styles.metricCardHeader}>Project &amp; Research Mix</div>
              <div className={styles.metricCardBody}>
                <div className={styles.donutWrap}>
                  <svg width="136" height="136" viewBox="0 0 120 120" aria-label="Project distribution donut chart">
                    <circle
                      cx="60"
                      cy="60"
                      r="42"
                      fill="transparent"
                      stroke="#18181b"
                      strokeWidth="22"
                      strokeDasharray="105 264"
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="42"
                      fill="transparent"
                      stroke="#60a5fa"
                      strokeWidth="22"
                      strokeDasharray="88 264"
                      strokeDashoffset="-105"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="42"
                      fill="transparent"
                      stroke="#bae6fd"
                      strokeWidth="22"
                      strokeDasharray="44 264"
                      strokeDashoffset="-193"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="42"
                      fill="transparent"
                      stroke="#d4d4d8"
                      strokeWidth="22"
                      strokeDasharray="27 264"
                      strokeDashoffset="-237"
                    />
                  </svg>
                  <div className={styles.donutLegend}>
                    <div className={styles.legendRow}>
                      <span className={styles.legendSwatch} style={{ background: "#18181b" }} />
                      <span>Network &amp; IDS (40%)</span>
                    </div>
                    <div className={styles.legendRow}>
                      <span className={styles.legendSwatch} style={{ background: "#60a5fa" }} />
                      <span>Forensics &amp; CLI (33%)</span>
                    </div>
                    <div className={styles.legendRow}>
                      <span className={styles.legendSwatch} style={{ background: "#bae6fd" }} />
                      <span>Offensive Security (17%)</span>
                    </div>
                    <div className={styles.legendRow}>
                      <span className={styles.legendSwatch} style={{ background: "#d4d4d8" }} />
                      <span>Backend Systems (10%)</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className={styles.metricCaption}>
                Balanced focus across network telemetry, binary forensics, and production backend
                engineering.
              </p>
            </div>

            {/* Horizontal Bar Chart Card */}
            <div className={styles.metricCard}>
              <div className={styles.metricCardHeader}>Production Scale Metrics</div>
              <div className={styles.metricCardBody}>
                <div className={styles.hBarList}>
                  <div className={styles.hBarRow}>
                    <span>Cost Reduction</span>
                    <div className={styles.hBarTrack}>
                      <div className={`${styles.hBarFill} ${styles.hBarFillSky}`} style={{ width: "95%" }} />
                    </div>
                    <span>~95%</span>
                  </div>
                  <div className={styles.hBarRow}>
                    <span>REST APIs</span>
                    <div className={styles.hBarTrack}>
                      <div className={styles.hBarFill} style={{ width: "88%" }} />
                    </div>
                    <span>300+</span>
                  </div>
                  <div className={styles.hBarRow}>
                    <span>Triggers Migrated</span>
                    <div className={styles.hBarTrack}>
                      <div className={`${styles.hBarFill} ${styles.hBarFillSky}`} style={{ width: "78%" }} />
                    </div>
                    <span>30+</span>
                  </div>
                  <div className={styles.hBarRow}>
                    <span>MongoDB Docs</span>
                    <div className={styles.hBarTrack}>
                      <div className={styles.hBarFill} style={{ width: "92%" }} />
                    </div>
                    <span>10M+</span>
                  </div>
                </div>
              </div>
              <p className={styles.metricCaption}>
                Measured across 10 continuous months and 3 consecutive contract renewals at
                LetsUpgrade Edtech.
              </p>
            </div>
          </div>

          <div className={styles.metricsBottomGrid}>
            {/* Core Technical Focus */}
            <div className={styles.metricCard}>
              <div className={styles.metricCardHeader}>Core Stack Depth</div>
              <div className={styles.metricCardBody}>
                <div className={styles.hBarList}>
                  <div className={styles.hBarRow}>
                    <span>Python / FastAPI</span>
                    <div className={styles.hBarTrack}>
                      <div className={styles.hBarFill} style={{ width: "92%" }} />
                    </div>
                    <span>92%</span>
                  </div>
                  <div className={styles.hBarRow}>
                    <span>Node.js / Express</span>
                    <div className={styles.hBarTrack}>
                      <div className={`${styles.hBarFill} ${styles.hBarFillSky}`} style={{ width: "90%" }} />
                    </div>
                    <span>90%</span>
                  </div>
                  <div className={styles.hBarRow}>
                    <span>Linux &amp; TCP/IP</span>
                    <div className={styles.hBarTrack}>
                      <div className={styles.hBarFill} style={{ width: "86%" }} />
                    </div>
                    <span>86%</span>
                  </div>
                  <div className={styles.hBarRow}>
                    <span>MongoDB / SQL</span>
                    <div className={styles.hBarTrack}>
                      <div className={`${styles.hBarFill} ${styles.hBarFillSky}`} style={{ width: "88%" }} />
                    </div>
                    <span>88%</span>
                  </div>
                </div>
              </div>
              <p className={styles.metricCaption}>
                Systems-first foundation combining backend engineering with network &amp; OS
                internals.
              </p>
            </div>

            {/* Vertical Bar Chart */}
            <div className={styles.metricCard}>
              <div className={styles.metricCardHeader}>Published Artifacts</div>
              <div className={styles.metricCardBody}>
                <div>
                  <div className={styles.vBarChart}>
                    <div className={styles.vBarCol}>
                      <span className={styles.vBarNum}>{PROJECTS_DATA.length}</span>
                      <div className={`${styles.vBarFill} ${styles.vBarFillDark}`} style={{ height: "82%" }} />
                    </div>
                    <div className={styles.vBarCol}>
                      <span className={styles.vBarNum}>{WRITEUPS_DATA.length}</span>
                      <div className={styles.vBarFill} style={{ height: "76%" }} />
                    </div>
                    <div className={styles.vBarCol}>
                      <span className={styles.vBarNum}>{BLOGS_DATA.length}</span>
                      <div className={`${styles.vBarFill} ${styles.vBarFillDark}`} style={{ height: "68%" }} />
                    </div>
                    <div className={styles.vBarCol}>
                      <span className={styles.vBarNum}>{primaryExp.contracts.length}</span>
                      <div className={styles.vBarFill} style={{ height: "52%" }} />
                    </div>
                  </div>
                  <div className={styles.vBarLabels}>
                    <span>Tools</span>
                    <span>Writeups</span>
                    <span>Blogs</span>
                    <span>Contracts</span>
                  </div>
                </div>
              </div>
              <p className={styles.metricCaption}>
                Every project is paired with a technical postmortem documenting architecture &amp;
                tradeoffs.
              </p>
            </div>

            {/* Trajectory Line Chart */}
            <div className={styles.metricCard}>
              <div className={styles.metricCardHeader}>Engineering Velocity</div>
              <div className={styles.metricCardBody}>
                <svg viewBox="0 0 260 120" width="100%" height="120" aria-label="Growth trajectory 2023 to 2026">
                  <line x1="20" y1="95" x2="245" y2="95" stroke="#18181b" strokeWidth="1.5" />
                  <polyline
                    fill="none"
                    stroke="#18181b"
                    strokeWidth="2.5"
                    points="28,84 95,68 165,42 232,18"
                  />
                  <circle cx="28" cy="84" r="5" fill="#cfe8ff" stroke="#18181b" strokeWidth="1.5" />
                  <circle cx="95" cy="68" r="5" fill="#cfe8ff" stroke="#18181b" strokeWidth="1.5" />
                  <circle cx="165" cy="42" r="5" fill="#cfe8ff" stroke="#18181b" strokeWidth="1.5" />
                  <circle cx="232" cy="18" r="5" fill="#60a5fa" stroke="#18181b" strokeWidth="1.5" />
                  <text x="20" y="112" fontSize="10" fontWeight="700" fill="#18181b">2023</text>
                  <text x="86" y="112" fontSize="10" fontWeight="700" fill="#18181b">2024</text>
                  <text x="155" y="112" fontSize="10" fontWeight="700" fill="#18181b">2025</text>
                  <text x="218" y="112" fontSize="10" fontWeight="700" fill="#18181b">2026</text>
                </svg>
              </div>
              <p className={styles.metricCaption}>
                Consistent progression from CS fundamentals &amp; hackathons to production scale &amp;
                security tooling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURED CASE STUDIES ==================== */}
      <section id="case-studies" className={styles.caseStudiesSection}>
        <div className={styles.container}>
          {/* CASE STUDY 01: LetsUpgrade Backend Engineering */}
          <div className={styles.caseStudyBlock}>
            <div>
              <span className={styles.skyPillBadge}>Case Study 01</span>
              <span className={`${styles.scriptAccent} ${styles.caseScriptTitle}`}>
                Production Scale
              </span>
              <h2 className={`${styles.displayHeading} ${styles.caseDisplayTitle}`}>
                BACKEND SYSTEMS
              </h2>
              <p className={styles.caseSubtitle}>
                {primaryExp.organization} • {primaryExp.duration}
              </p>

              <div className={styles.caseSubBlock}>
                <h3 className={styles.caseSubLabel}>The Challenge</h3>
                <p className={styles.caseSubText}>
                  Legacy MongoDB Atlas database triggers created high cloud compute expenses and
                  scaling bottlenecks across a production platform serving 300+ REST APIs and 10M+
                  documents.
                </p>
              </div>

              <div className={styles.caseSubBlock}>
                <h3 className={styles.caseSubLabel}>The Approach</h3>
                <p className={styles.caseSubText}>
                  Migrated 30+ Atlas triggers into dedicated, decoupled Node.js event-driven
                  workers, enforced server-side payload validation, and tuned database indexes across
                  high-traffic collections.
                </p>
              </div>

              <div className={styles.workflowRow}>
                <div className={styles.workflowStep}>
                  <Search size={18} />
                  <span className={styles.workflowStepLabel}>Audit</span>
                </div>
                <div className={styles.workflowStep}>
                  <Layers size={18} />
                  <span className={styles.workflowStepLabel}>Decouple</span>
                </div>
                <div className={styles.workflowStep}>
                  <ShieldCheck size={18} />
                  <span className={styles.workflowStepLabel}>Harden</span>
                </div>
                <div className={styles.workflowStep}>
                  <TrendingUp size={18} />
                  <span className={styles.workflowStepLabel}>Scale</span>
                </div>
              </div>

              <div className={styles.resultBox}>
                <div className={styles.resultMetricItem}>
                  <span className={styles.resultValue}>~95%</span>
                  <span className={styles.resultLabel}>Compute Cost Reduction</span>
                </div>
                <div className={styles.resultMetricItem}>
                  <span className={styles.resultValue}>300+</span>
                  <span className={styles.resultLabel}>REST APIs &amp; 10M+ Docs</span>
                </div>
              </div>
            </div>

            <div className={styles.deliverablesGrid}>
              {primaryExp.contracts.map((contract) => (
                <a
                  key={contract.id}
                  href={contract.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.deliverableTile}
                  title={`View ${contract.termTitle}`}
                >
                  <Image
                    src={contract.fileUrl}
                    alt={contract.termTitle}
                    width={240}
                    height={250}
                    className={styles.deliverableImg}
                  />
                </a>
              ))}

              <div className={styles.deliverableTile}>
                <div className={`${styles.deliverableTextTile} ${styles.deliverableTextTileSky}`}>
                  <span className={styles.tileKicker}>EVENT ARCHITECTURE</span>
                  <span className={styles.tileMain}>30+ TRIGGERS MIGRATED</span>
                  <span className={styles.tileSub}>Async Node.js background workers</span>
                </div>
              </div>

              <div className={styles.deliverableTile}>
                <div className={`${styles.deliverableTextTile} ${styles.deliverableTextTileDark}`}>
                  <span className={styles.tileKicker}>DATABASE SCALE</span>
                  <span className={styles.tileMain}>10M+ MONGODB DOCS</span>
                  <span className={styles.tileSub}>Index tuning &amp; query sanitization</span>
                </div>
              </div>

              <div className={styles.deliverableTile}>
                <div className={styles.deliverableTextTile}>
                  <span className={styles.tileKicker}>RETENTION</span>
                  <span className={styles.tileMain}>3 CONSECUTIVE CONTRACTS</span>
                  <span className={styles.tileSub}>Sept 2025 – July 2026</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.caseStudyDivider} />

          {/* CASE STUDY 02: CYBERSECURITY */}
          <div className={styles.caseStudyBlock}>
            <div className={styles.deliverablesGrid}>
              <div className={styles.deliverableTile}>
                <div className={`${styles.deliverableTextTile} ${styles.deliverableTextTileDark}`}>
                  <span className={styles.tileKicker}>NETWORK TELEMETRY</span>
                  <span className={styles.tileMain}>CYBER // SONAR</span>
                  <span className={styles.tileSub}>60 FPS radar &amp; Layer 2 ARP discovery</span>
                </div>
              </div>

              <div className={styles.deliverableTile}>
                <div className={`${styles.deliverableTextTile} ${styles.deliverableTextTileSky}`}>
                  <span className={styles.tileKicker}>BINARY FORENSICS</span>
                  <span className={styles.tileMain}>FILE IDENTIFIER</span>
                  <span className={styles.tileSub}>Magic-byte parsing &amp; spoofing alerts</span>
                </div>
              </div>

              <div className={styles.deliverableTile}>
                <div className={styles.deliverableTextTile}>
                  <span className={styles.tileKicker}>DECEPTION &amp; LOGS</span>
                  <span className={styles.tileMain}>HONEYPOT &amp; IDS</span>
                  <span className={styles.tileSub}>Sliding-window brute-force detection</span>
                </div>
              </div>

              <div className={styles.deliverableTile}>
                <div className={styles.deliverableTextTile}>
                  <span className={styles.tileKicker}>ENTROPY AUDIT</span>
                  <span className={styles.tileMain}>PASSGUARD</span>
                  <span className={styles.tileSub}>100% local k-Anonymity breach check</span>
                </div>
              </div>

              <div className={styles.deliverableTile}>
                <div className={`${styles.deliverableTextTile} ${styles.deliverableTextTileSky}`}>
                  <span className={styles.tileKicker}>GIT HYGIENE</span>
                  <span className={styles.tileMain}>REPOCHECKER</span>
                  <span className={styles.tileSub}>Pre-push secret &amp; .gitignore scanner</span>
                </div>
              </div>

              <div className={styles.deliverableTile}>
                <div className={`${styles.deliverableTextTile} ${styles.deliverableTextTileDark}`}>
                  <span className={styles.tileKicker}>RESEARCH</span>
                  <span className={styles.tileMain}>WRITEUPS &amp; LABS</span>
                  <span className={styles.tileSub}>SQLi, XSS, auth &amp; SUID postmortems</span>
                </div>
              </div>
            </div>

            <div>
              <span className={styles.skyPillBadge}>Case Study 02</span>
              <span className={`${styles.scriptAccent} ${styles.caseScriptTitle}`}>
                Offensive &amp; Defensive
              </span>
              <h2 className={`${styles.displayHeading} ${styles.caseDisplayTitle}`}>
                CYBERSECURITY
              </h2>
              <p className={styles.caseSubtitle}>
                NETWORK TELEMETRY • BINARY FORENSICS • IDS &amp; AUTH AUDITING
              </p>

              <div className={styles.caseSubBlock}>
                <h3 className={styles.caseSubLabel}>The Challenge</h3>
                <p className={styles.caseSubText}>
                  Real-world vulnerabilities hide in everyday blind spots—extension spoofing,
                  ephemeral DHCP/MAC tracking, leaked credentials, and unmonitored authentication
                  endpoints.
                </p>
              </div>

              <div className={styles.caseSubBlock}>
                <h3 className={styles.caseSubLabel}>The Approach</h3>
                <p className={styles.caseSubText}>
                  Engineered custom security tools from first principles: Layer 2 ARP radar
                  telemetry, in-memory magic-byte inspection, a multi-tier honeypot &amp; IDS, and
                  local-first password &amp; repository secret auditors.
                </p>
              </div>

              <div className={styles.workflowRow}>
                <div className={styles.workflowStep}>
                  <Radar size={18} />
                  <span className={styles.workflowStepLabel}>Recon</span>
                </div>
                <div className={styles.workflowStep}>
                  <Search size={18} />
                  <span className={styles.workflowStepLabel}>Analyze</span>
                </div>
                <div className={styles.workflowStep}>
                  <Activity size={18} />
                  <span className={styles.workflowStepLabel}>Detect</span>
                </div>
                <div className={styles.workflowStep}>
                  <ShieldCheck size={18} />
                  <span className={styles.workflowStepLabel}>Harden</span>
                </div>
              </div>

              <div className={styles.resultBox}>
                <div className={styles.resultMetricItem}>
                  <span className={styles.resultValue}>{PROJECTS_DATA.length} Tools</span>
                  <span className={styles.resultLabel}>Security &amp; Forensics</span>
                </div>
                <div className={styles.resultMetricItem}>
                  <span className={styles.resultValue}>{WRITEUPS_DATA.length} Writeups</span>
                  <span className={styles.resultLabel}>Root-Cause Postmortems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ADDITIONAL WORK / ARCHIVE GRID ==================== */}
      <section className={styles.archiveSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <span className={`${styles.scriptAccent}`} style={{ fontSize: 40, display: "block", marginBottom: -8 }}>
              Additional
            </span>
            <h2 className={`${styles.displayHeading} ${styles.sectionTitleLg}`}>
              PROJECTS &amp; WRITEUPS
            </h2>
          </div>

          <div className={styles.filterTabs} role="tablist" aria-label="Filter portfolio artifacts">
            {(["ALL", "SECURITY TOOLS", "NETWORK & IDS", "WRITEUPS", "BLOGS"] as ArchiveFilter[]).map(
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === tab}
                  onClick={() => setActiveFilter(tab)}
                  className={`${styles.filterTab} ${activeFilter === tab ? styles.filterTabActive : ""
                    }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          <div className={styles.archiveGrid}>
            {archiveItems.map((item) => (
              <article key={item.id} className={styles.archiveCard}>
                <div className={styles.windowHeader}>
                  <div className={styles.windowDots} aria-hidden="true">
                    <span className={`${styles.dot} ${styles.dotRed}`} />
                    <span className={`${styles.dot} ${styles.dotYellow}`} />
                    <span className={`${styles.dot} ${styles.dotGreen}`} />
                  </div>
                  <span className={styles.windowTitle}>{item.meta.split("•")[0].trim()}</span>
                </div>

                {item.previewImage && (
                  <div className={styles.archiveThumbWrap}>
                    <Image
                      src={item.previewImage}
                      alt={`${item.title} preview`}
                      width={400}
                      height={240}
                      className={styles.archiveThumbImg}
                    />
                  </div>
                )}

                <div className={styles.archiveBody}>
                  <span className={styles.archiveKindTag}>{item.badge}</span>
                  <h3 className={styles.archiveTitle}>{item.title}</h3>
                  <p className={styles.archiveSummary}>{item.summary}</p>
                </div>

                <div className={styles.archiveFooter}>
                  <span>{item.meta}</span>
                  {item.primaryUrl ? (
                    <a
                      href={item.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.archiveLink}
                    >
                      <span>{item.primaryLabel}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => selectView("filesystem")}
                      className={styles.archiveLink}
                    >
                      <span>Open in OS</span>
                      <Terminal size={13} />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TOOLKIT & CERTIFICATIONS ==================== */}
      <section id="skills" className={styles.toolkitSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderCenter}>
            <span className={`${styles.scriptAccent}`} style={{ fontSize: 40, display: "block", marginBottom: -8 }}>
              Academic
            </span>
            <h2 className={`${styles.displayHeading} ${styles.sectionTitleLg}`}>
              TOOLKIT
            </h2>
          </div>

          {/* Terminal Tech Stack Listing */}
          <div className={styles.toolkitRowBlock}>
            <div className={`${styles.windowFrame} ${styles.toolkitTerminalWindow}`} data-cursor-surface="dark">
              <div className={`${styles.windowHeader} ${styles.windowHeaderDark}`}>
                <div className={styles.windowDots} aria-hidden="true">
                  <span className={`${styles.dot} ${styles.dotRed}`} />
                  <span className={`${styles.dot} ${styles.dotYellow}`} />
                  <span className={`${styles.dot} ${styles.dotGreen}`} />
                </div>
                <span className={styles.windowTitle}>tech-stack.sh</span>
              </div>
              <div className={styles.toolkitTerminalBody}>
                <div className={styles.termComment}># list tech stack</div>
                <div className={styles.termCmdRow}>
                  <span className={styles.termPrompt}>husain@sec:~$</span>{" "}
                  <span>ls tech-stack</span>
                </div>
                <div className={styles.termCategoriesGrid}>
                  {SKILLS_DATA.slice(0, 7).map((cat) => (
                    <div key={cat.id} className={styles.termCategoryBlock}>
                      <div className={styles.termDirName}>{cat.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/</div>
                      <div className={styles.termSkillsList}>
                        {cat.skills.join(" • ")}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.toolkitSplit}>
            {/* Left: Verified Experience & Credentials */}
            <div className={styles.certColumn}>
              <span className={styles.skyPillBadge} style={{ alignSelf: "flex-start", marginBottom: 4 }}>
                Verified Credentials
              </span>

              {primaryExp.contracts.map((c) => (
                <a
                  key={c.id}
                  href={c.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.certCard}
                >
                  <div className={styles.certIconBox}>
                    <Award size={16} />
                  </div>
                  <div>
                    <div className={styles.certTitle}>{c.badge}</div>
                    <div className={styles.certSub}>
                      {primaryExp.organization} • {c.period}
                    </div>
                  </div>
                </a>
              ))}

              <div className={styles.certCard}>
                <div className={styles.certIconBox}>
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <div className={styles.certTitle}>Hackathon Organizer &amp; Mentor</div>
                  <div className={styles.certSub}>
                    3 University Hackathons (₹6,85,000+ pools) &amp; ITM Buildathon 3.0
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Featured Education Card */}
            <div className={styles.eduColumn}>
              <div className={styles.eduCard}>
                <div className={styles.eduCardTop}>
                  <span className={styles.eduCardTopLabel}>Education</span>
                </div>
                <div className={styles.eduCardBody}>
                  <div className={styles.eduInstitution}>{primaryEdu.institution}</div>
                  <div className={styles.eduDegree}>{primaryEdu.degree}</div>
                  <div className={styles.eduPeriod}>{primaryEdu.period}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CONTACT / FOOTER ==================== */}
      <footer id="contact" className={styles.contactSection} data-cursor-surface="dark">
        <div className={styles.container}>
          <div className={styles.contactBox}>
            <div>
              <h2 className={styles.contactTitle}>LET&apos;S CONNECT</h2>
              <p className={styles.contactSub}>
                Open to Cybersecurity Internships, Security Engineering, and Backend Developer roles
                in {PROFILE_DATA.location} or remote.
              </p>
            </div>

            <div className={styles.contactSocialRow} aria-label="Social profiles">
              <a
                href={PROFILE_DATA.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactSocialPill}
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE_DATA.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactSocialPill}
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE_DATA.x}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactSocialPill}
              >
                <XIcon size={14} />
                <span>X</span>
              </a>
              <a
                href={PROFILE_DATA.medium}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactSocialPill}
              >
                <BookOpen size={15} />
                <span>Medium</span>
              </a>
            </div>

            <div className={styles.contactActions}>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.contactEmailBtn}
              >
                {copiedEmail ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedEmail ? "Email Copied!" : PROFILE_DATA.email}</span>
              </button>

              <a
                href={PROFILE_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactFsBtn}
              >
                <FileText size={15} />
                <span>Resume PDF</span>
              </a>

              <button
                type="button"
                onClick={() => selectView("filesystem")}
                className={styles.contactFsBtn}
              >
                <Lock size={15} />
                <span>Switch to Filesystem View</span>
              </button>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>
              © {new Date().getFullYear()} {PROFILE_DATA.name} • {PROFILE_DATA.location}
            </span>
            <a href="#top" className={styles.footerBackTop}>
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
