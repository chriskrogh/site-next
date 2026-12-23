import type { Metadata } from "next";
import Image from "next/image";

import { createPageMetadata } from "@/app/_utils/seo";

import { CONTAINER_CLASSNAME, CONTENT_CONTAINER_CLASSNAME } from "../styles";

export const metadata: Metadata = createPageMetadata({
  title: "Work",
  description:
    "A snapshot of Chris Krogh's software engineering work at Faire, Vings, and Memorie, including product engineering with React, Next.js, Expo, and TypeScript.",
  path: "/work",
  keywords: [
    "Faire",
    "Vings",
    "Memorie",
    "software engineering work",
    "React",
    "Next.js",
    "Expo",
    "TypeScript",
  ],
});

const Page: React.FC = () => {
  return (
    <main className={CONTAINER_CLASSNAME}>
      <div className={CONTENT_CONTAINER_CLASSNAME}>
        <h1 className="mb-8 text-3xl font-semibold tracking-tight font-heading scroll-m-20">
          Work
        </h1>
        <div className="mb-8 flex items-center gap-3">
          <Image
            src="/faire-logo.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-sm"
          />
          <h2>Faire</h2>
        </div>
        <div className="sm:flex justify-between items-end mb-3">
          <h4>Staff Software Engineer</h4>
          <p>Aug, 2026 - now</p>
        </div>
        <p className="mb-4">
          As a staff software engineer at Faire, I&apos;m the frontend lead for a
          shopping assistant that helps retailers discover and buy on Faire. I
          partner closely with product and design on what we build and when, and
          take on the hard technical and UX problems that come with making
          conversational shopping feel fast, trustworthy, and useful.
        </p>

        <div className="sm:flex justify-between items-end mb-3 mt-8">
          <h4>Senior Software Engineer</h4>
          <p>Feb, 2024 - Aug, 2026</p>
        </div>
        <p className="mb-4">
          As a senior software engineer at Faire, I led high-leverage
          performance work across cart, checkout, PDP, and logged-out discovery.
          I shipped React Server Component migrations, aggressive data
          prefetching, static generation infrastructure, and React Compiler
          adoption that improved core page latency and contributed measurable
          order-volume wins.
          <br />
          <br />
          I also helped modernize how Faire builds frontend software. I drove
          the multi-year hooks and MobX migration across the finish line, helped
          unlock Turbopack and the React Compiler, decomposed product areas out
          of a deprecated monolith, improved high-traffic CI pipelines, and
          shared patterns that let other teams move faster without needing me in
          the room.
        </p>

        <div className="sm:flex justify-between items-end mb-3 mt-8">
          <h4>Software Engineer II</h4>
          <p>Feb, 2023 - Feb, 2024</p>
        </div>
        <p className="mb-4">
          When I returned full time, I helped turn Next.js from an exploration
          into a core part of Faire&apos;s frontend infrastructure. I prototyped the
          migration, designed localization and build tooling, and led Faire&apos;s
          first server component page migration to prove the performance upside.
          <br />
          <br />
          Alongside that platform work, I led major exclusivity milestones and
          mentored engineers through the patterns that became the foundation for
          faster product development.
        </p>

        <div className="sm:flex justify-between items-end mb-3 mt-8">
          <h4>Software Engineer</h4>
          <p>Apr, 2022 - Feb, 2023</p>
        </div>
        <p className="mb-4">
          I helped modernize Faire&apos;s React codebase through hooks, react-query,
          migration tooling, dashboards, guides, and hundreds of PR reviews.
        </p>

        <div className="sm:flex justify-between items-end mb-3 mt-8">
          <h4>Frontend Engineer Intern</h4>
          <p>Jan, 2021 - Apr, 2021</p>
        </div>
        <p className="mb-4">
          As an intern, I worked on the retailer apparel team and helped build
          features for our Winter market. I also worked on some of our internal
          tools to add UI for triggering Jira reminders & actions manually.
        </p>

        <section className="mt-12">
          <div className="mb-8 flex items-center gap-3">
            <Image
              src="/vings.svg"
              alt=""
              width={28}
              height={31}
              className="h-8 w-auto"
            />
            <h2>Vings</h2>
          </div>

          <div className="mb-3 sm:flex sm:items-end sm:justify-between">
            <h4>Founder / Builder</h4>
            <p>Shipped June, 2025</p>
          </div>
          <p className="mb-4">
            I shipped{" "}
            <a
              href="https://www.vin.gs"
              target="_blank"
              className="underline"
            >
              Vings
            </a>
            , which keeps one picture of your money across banking, cards,
            investments, and crypto. That picture is open to AI apps such as{" "}
            <a
              href="https://chatgpt.com/plugins/plugin_asdk_app_6a4f90150bb08191a72eae10c5b44b91"
              target="_blank"
              className="underline"
            >
              ChatGPT
            </a>{" "}
            and{" "}
            <a
              href="https://claude.ai/directory/vings"
              target="_blank"
              className="underline"
            >
              Claude
            </a>
            , so you can ask about spending, budgets, cashflow, and portfolio
            from the tools you already use.
            <br />
            <br />
            Vings still covers accounts, transactions, budgets, and portfolio
            tracking across web and mobile. Connected apps read only the data
            you approve. I built the project across React, Next.js, Expo,
            TypeScript, tRPC, and Postgres, with an MCP server and API for
            people who want to bring their own tools.
          </p>
        </section>

        <section className="mt-12">
          <div className="mb-8 flex items-center gap-3">
            <span className="inline-flex shrink-0 items-center justify-center rounded-sm bg-foreground p-0.5 dark:bg-transparent dark:p-0">
              <Image
                src="/memorie.png"
                alt=""
                width={32}
                height={32}
                className="h-8 w-auto"
              />
            </span>
            <h2>Memorie</h2>
          </div>

          <div className="mb-3 sm:flex sm:items-end sm:justify-between">
            <h4>Founder / Builder</h4>
            <p>Shipped December, 2026</p>
          </div>
          <p className="mb-4">
            I shipped{" "}
            <a
              href="https://memorie.space"
              target="_blank"
              className="underline"
            >
              Memorie
            </a>
            , a private iPhone app for keeping photos, videos, and stories
            together. A Memory holds Moments from a trip, a tradition, or
            everyday life. Each Moment can include photos, videos, a place, and
            a few words.
            <br />
            <br />
            You can share a single Moment or a whole Memory with the people who
            were there. Viewers can message and react. Collaborators can add
            photos and videos, and Memory collaborators can add Moments of their
            own. The library starts private and works offline without an
            account. The product is available on the{" "}
            <a
              href="https://apps.apple.com/ca/app/memorie-moments-you-share/id6838334406"
              target="_blank"
              className="underline"
            >
              App Store
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
};

export default Page;
