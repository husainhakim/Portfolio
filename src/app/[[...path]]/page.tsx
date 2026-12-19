import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ClientWorkspace } from "@/components/ClientWorkspace";
import { PROJECTS_DATA } from "@/data/projectsData";
import { WRITEUPS_DATA } from "@/data/writeupsData";
import { BLOGS_DATA } from "@/data/blogsData";
import { PROFILE_DATA } from "@/data/profileData";
import { SITE_CONFIG, getCanonicalUrl } from "@/lib/siteConfig";

interface PageProps {
  params: Promise<{ path?: string[] }>;
}

function findProjectBySlug(slug: string) {
  return (
    PROJECTS_DATA.find((p) => p.slug === slug || p.id === slug) ||
    (slug === "cyber-sonar" ? PROJECTS_DATA.find((p) => p.slug === "network-device-scanner") : undefined) ||
    (slug === "file-sign-identifier" ? PROJECTS_DATA.find((p) => p.slug === "file-identifier") : undefined) ||
    (slug === "password-strength-checker" ? PROJECTS_DATA.find((p) => p.slug === "passguard") : undefined) ||
    (slug === "ids" ? PROJECTS_DATA.find((p) => p.slug === "intrusion-detection-system") : undefined)
  );
}

function findWriteupFromPath(pathArray: string[]) {
  if (pathArray.length === 2) {
    const slug = pathArray[1];
    return WRITEUPS_DATA.find((w) => w.slug === slug || w.id === slug);
  }
  if (pathArray.length === 3) {
    const [, category, slug] = pathArray;
    return WRITEUPS_DATA.find((w) => w.category === category && w.slug === slug);
  }
  return undefined;
}

export function generateStaticParams() {
  const staticPaths: { path?: string[] }[] = [
    { path: [] },
    { path: ["about"] },
    { path: ["projects"] },
    { path: ["projects", "cyber-sonar"] },
    { path: ["projects", "file-sign-identifier"] },
    { path: ["projects", "password-strength-checker"] },
    { path: ["writeups"] },
    { path: ["blogs"] },
    { path: ["skills"] },
    { path: ["experience"] },
    { path: ["contact"] },
    { path: ["vault"] },
    { path: ["manual"] },
  ];

  function collectVfsPaths(node: import("@/data/filesystemData").FSNode) {
    const parts = node.path.split("/").filter(Boolean);
    staticPaths.push({ path: parts });
    if (node.type === "directory") {
      node.children.forEach(collectVfsPaths);
    }
  }
  collectVfsPaths(VIRTUAL_FS);

  PROJECTS_DATA.forEach((p) => {
    staticPaths.push({ path: ["projects", p.slug] });
  });

  WRITEUPS_DATA.forEach((w) => {
    staticPaths.push({ path: ["writeups", w.slug] });
    staticPaths.push({ path: ["writeups", w.category, w.slug] });
  });

  BLOGS_DATA.forEach((b) => {
    staticPaths.push({ path: ["blogs", b.slug] });
  });

  return staticPaths;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const pathArray = resolvedParams.path || [];
  const fullPath = `/${pathArray.join("/")}`;
  const canonicalUrl = getCanonicalUrl(fullPath);

  // 1. Root Homepage
  if (pathArray.length === 0) {
    return {
      title: "Husain Hakim | Computer Science Student & Cybersecurity Portfolio",
      description: SITE_CONFIG.description,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: "Husain Hakim | Computer Science Student & Cybersecurity Portfolio",
        description: SITE_CONFIG.description,
        url: canonicalUrl,
        type: "profile",
      },
    };
  }

  const segment0 = pathArray[0].toLowerCase();

  // 2. About
  if (segment0 === "about") {
    const title = "About Husain Hakim | Computer Science & Cybersecurity Mindset";
    const description =
      "Background, education at ITM Skills University, offensive and defensive security philosophy, and systems engineering methodologies of Husain Hakim.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl, type: "profile" },
    };
  }

  // Workstation Manual
  if (segment0 === "manual") {
    const title = "Workstation Manual & Guide | Husain Hakim";
    const description =
      "Workstation Superpowers, CLI Hotkeys, CTF Vault, and Achievements Guide.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl, type: "profile" },
    };
  }

  // 3. Projects
  if (segment0 === "projects") {
    if (pathArray.length > 1) {
      const slug = pathArray[1];
      const project = findProjectBySlug(slug);
      if (project) {
        const title = `${project.name} | Security Tool by Husain Hakim`;
        const description = `${project.name}: ${project.summary} Built with ${project.technologies.join(", ")}.`;
        return {
          title,
          description,
          keywords: [
            ...SITE_CONFIG.keywords,
            project.name,
            project.category,
            ...project.technologies,
            ...project.securityConcepts,
          ],
          alternates: { canonical: canonicalUrl },
          openGraph: {
            title,
            description,
            url: canonicalUrl,
            type: "article",
          },
        };
      }
    }

    const title = "Security Projects & Tools | Husain Hakim";
    const description =
      "Bespoke cybersecurity, network reconnaissance, and forensics utilities engineered by Husain Hakim, including CYBER // SONAR and File Signature Detector.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl },
    };
  }

  // 4. Writeups
  if (segment0 === "writeups") {
    const writeup = findWriteupFromPath(pathArray);
    if (writeup) {
      const title = `${writeup.title} | Security Research Writeup`;
      const description = writeup.summary;
      return {
        title,
        description,
        alternates: { canonical: canonicalUrl },
        openGraph: {
          title,
          description,
          url: canonicalUrl,
          type: "article",
        },
      };
    }

    const title = "Security Research & Lab Writeups | Husain Hakim";
    const description =
      "Technical offensive and defensive security writeups on SUID binary privilege escalation, network scanning methodologies, and defense architectures.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl },
    };
  }

  // 5. Blogs
  if (segment0 === "blogs") {
    if (pathArray.length > 1) {
      const slug = pathArray[1];
      const blog = BLOGS_DATA.find((b) => b.slug === slug);
      if (blog) {
        const title = `${blog.title} | Technical Publication`;
        const description = blog.summary;
        return {
          title,
          description,
          alternates: { canonical: canonicalUrl },
          openGraph: {
            title,
            description,
            url: canonicalUrl,
            type: "article",
          },
        };
      }
    }

    const title = "Technical Articles & Publications | Husain Hakim";
    const description =
      "In-depth articles covering backend architectures, security testing, and systems engineering by Husain Hakim.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl },
    };
  }

  // 6. Skills
  if (segment0 === "skills") {
    const title = "Technical Skills & Security Matrix | Husain Hakim";
    const description =
      "Technical competencies in Python, C++, Linux Kernel & Internals, Network Packet Analysis, and Penetration Testing.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl },
    };
  }

  // 7. Experience
  if (segment0 === "experience") {
    const title = "Professional Experience & Leadership | Husain Hakim";
    const description =
      "Professional track record as Backend Developer at LetsUpgrade and University Hackathon Organizer (₹6,85,000+ Prize Pools).";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl },
    };
  }

  // 8. Contact
  if (segment0 === "contact") {
    const title = "Contact & Communications | Husain Hakim";
    const description =
      "Get in touch with Husain Hakim for cybersecurity research, penetration testing collaborations, or software development.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl },
    };
  }

  // 9. Vault
  if (segment0 === "vault") {
    const title = "Personal Security Vault | Husain Hakim";
    const description = "Encrypted personal vault and security credentials portal.";
    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: { title, description, url: canonicalUrl },
    };
  }

  // Fallback
  return {
    title: "Husain Hakim | Computer Science Student & Cybersecurity Portfolio",
    description: SITE_CONFIG.description,
    alternates: { canonical: canonicalUrl },
  };
}

import { notFound } from "next/navigation";
import { findNodeByPath, VIRTUAL_FS } from "@/data/filesystemData";

function isValidPath(pathArray: string[]): boolean {
  if (pathArray.length === 0) return true;
  const seg0 = pathArray[0].toLowerCase();

  if (seg0 === "about" || seg0 === "skills" || seg0 === "experience" || seg0 === "contact" || seg0 === "vault" || seg0 === "manual") {
    return pathArray.length === 1;
  }
  if (seg0 === "projects") {
    if (pathArray.length === 1) return true;
    if (pathArray.length === 2) return findProjectBySlug(pathArray[1]) !== undefined;
    return false;
  }
  if (seg0 === "writeups") {
    if (pathArray.length === 1) return true;
    return findWriteupFromPath(pathArray) !== undefined;
  }
  if (seg0 === "blogs") {
    if (pathArray.length === 1) return true;
    if (pathArray.length === 2) return BLOGS_DATA.some((b) => b.slug === pathArray[1]);
    return false;
  }
  if (seg0 === "home") {
    return findNodeByPath(`/${pathArray.join("/")}`, VIRTUAL_FS) !== null;
  }
  return false;
}

export default async function Page({ params }: PageProps) {
  const resolvedParams = await params;
  const pathArray = resolvedParams.path || [];

  if (!isValidPath(pathArray)) {
    notFound();
  }

  const fullPath = `/${pathArray.join("/")}`;
  const canonicalUrl = getCanonicalUrl(fullPath);

  // Build Breadcrumbs
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Workspace Root",
      item: SITE_CONFIG.url,
    },
  ];

  let currentBuiltPath = "";
  pathArray.forEach((seg, idx) => {
    currentBuiltPath += `/${seg}`;
    const name = seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " ");
    breadcrumbItems.push({
      "@type": "ListItem",
      position: idx + 2,
      name,
      item: getCanonicalUrl(currentBuiltPath),
    });
  });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  // Check if active item is a project
  let projectSchema = null;
  let activeProject = null;
  if (pathArray[0] === "projects" && pathArray[1]) {
    activeProject = findProjectBySlug(pathArray[1]);
    if (activeProject) {
      projectSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: activeProject.name,
        description: activeProject.summary,
        applicationCategory: "SecurityApplication",
        operatingSystem: "Linux, macOS, Windows",
        author: {
          "@type": "Person",
          name: "Husain Hakim",
          jobTitle: "Computer Science Student",
          alumniOf: "ITM Skills University",
          url: "https://portfolio.husainhakim.workers.dev/",
        },
        codeRepository: activeProject.githubUrl || "https://github.com/husainhakim",
      };
    }
  }

  // Check if active item is a writeup
  let writeupSchema = null;
  let activeWriteup = null;
  if (pathArray[0] === "writeups" && pathArray.length >= 2) {
    activeWriteup = findWriteupFromPath(pathArray);
    if (activeWriteup) {
      writeupSchema = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: activeWriteup.title,
        description: activeWriteup.summary,
        author: {
          "@type": "Person",
          name: "Husain Hakim",
          url: "https://portfolio.husainhakim.workers.dev/",
        },
        datePublished: activeWriteup.date || "2026-08-25",
        mainEntityOfPage: canonicalUrl,
      };
    }
  }

  // Determine single primary heading for semantic crawlable source
  let semanticHeading = `${PROFILE_DATA.name} | ${PROFILE_DATA.title}`;
  let semanticDescription = PROFILE_DATA.summary;

  if (activeProject) {
    semanticHeading = `${activeProject.name} | Security Tool by Husain Hakim`;
    semanticDescription = activeProject.summary;
  } else if (activeWriteup) {
    semanticHeading = `${activeWriteup.title} | Security Writeup by Husain Hakim`;
    semanticDescription = activeWriteup.summary;
  } else if (pathArray[0] === "about") {
    semanticHeading = `About Husain Hakim | Computer Science Student & Cybersecurity Researcher`;
    semanticDescription = PROFILE_DATA.summary;
  } else if (pathArray[0] === "projects") {
    semanticHeading = `Offensive & Defensive Security Projects | Husain Hakim`;
    semanticDescription = "Directory of bespoke security utilities, network scanners, and forensics tools.";
  } else if (pathArray[0] === "writeups") {
    semanticHeading = `Cybersecurity Research & Penetration Testing Writeups | Husain Hakim`;
    semanticDescription = "Technical security research, SUID privilege escalation, and lab postmortems.";
  } else if (pathArray[0] === "contact") {
    semanticHeading = `Contact Husain Hakim`;
    semanticDescription = `Get in touch for cybersecurity research and software engineering collaborations.`;
  }

  return (
    <>
      {/* Structured Breadcrumbs Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Project Software Schema if applicable */}
      {projectSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
        />
      )}

      {/* Writeup Article Schema if applicable */}
      {writeupSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(writeupSchema) }}
        />
      )}

      {/* Client Interactive Workspace */}
      <ClientWorkspace />

      {/* Crawlable Semantic Layer with Full Server-Rendered Content for AI & Search Engines */}
      <section
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: 0,
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "normal",
          border: 0,
        }}
        aria-hidden="true"
      >
        <article>
          <h1>{semanticHeading}</h1>
          <p>{semanticDescription}</p>

          {activeProject && (
            <section>
              <h2>Project Overview & Threat Context</h2>
              <p>{activeProject.summary}</p>
              <h3>Problem Statement & Objective</h3>
              <p>{activeProject.problemStatement}</p>

              <h3>Security Concepts & Principles</h3>
              <ul>
                {activeProject.securityConcepts.map((sc, i) => (
                  <li key={i}>{sc}</li>
                ))}
              </ul>

              <h3>Technologies & Tools</h3>
              <ul>
                {activeProject.technologies.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>

              <h3>Technical Architecture & Mechanics</h3>
              <ul>
                {activeProject.architectureDetails.map((arch, i) => (
                  <li key={i}>{arch}</li>
                ))}
              </ul>

              <h3>Key Capabilities & Features</h3>
              <ul>
                {activeProject.keyFeatures.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>

              {activeProject.cliUsageExample && (
                <div>
                  <h3>CLI Usage Demonstration</h3>
                  <pre>
                    <code>{activeProject.cliUsageExample}</code>
                  </pre>
                </div>
              )}

              <h3>Lessons Learned</h3>
              <ul>
                {activeProject.lessonsLearned.map((ll, i) => (
                  <li key={i}>{ll}</li>
                ))}
              </ul>

              <h3>Future Roadmap</h3>
              <ul>
                {activeProject.futureRoadmap.map((fr, i) => (
                  <li key={i}>{fr}</li>
                ))}
              </ul>

              <div>
                <h3>Source Code & Live Links</h3>
                {activeProject.githubUrl && (
                  <a href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer">
                    View on GitHub: {activeProject.githubUrl}
                  </a>
                )}
                {activeProject.demoUrl && (
                  <a href={activeProject.demoUrl} target="_blank" rel="noopener noreferrer">
                    Live Demo: {activeProject.demoUrl}
                  </a>
                )}
              </div>
            </section>
          )}

          {activeWriteup && (
            <section>
              <h2>{activeWriteup.title}</h2>
              <p>{activeWriteup.summary}</p>
              {activeWriteup.markdownContent && (
                <div>{activeWriteup.markdownContent}</div>
              )}
            </section>
          )}

          <nav aria-label="Internal Workspace Sitemap">
            <ul>
              <li><Link href="/">/home/husain (Root)</Link></li>
              <li><Link href="/about">/home/husain/about.md</Link></li>
              <li><Link href="/projects">/home/husain/projects</Link></li>
              {PROJECTS_DATA.map((p) => (
                <li key={p.id}>
                  <Link href={`/projects/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
              <li><Link href="/writeups">/home/husain/writeups</Link></li>
              {WRITEUPS_DATA.map((w) => (
                <li key={w.id}>
                  <Link href={`/writeups/${w.category}/${w.slug}`}>{w.title}</Link>
                </li>
              ))}
              <li><Link href="/blogs">/home/husain/blogs</Link></li>
              <li><Link href="/skills">/home/husain/skills</Link></li>
              <li><Link href="/experience">/home/husain/experience</Link></li>
              <li><Link href="/contact">/home/husain/contact</Link></li>
            </ul>
          </nav>
        </article>
      </section>
    </>
  );
}
