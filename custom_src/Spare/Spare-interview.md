## INTERVIEW

### Job Description

**Senior Software Developer - New Products**

https://www.linkedin.com/jobs/view/4298225951/?trk=flagship3_job_home_appliedjobs&refId=e874f73b-bb70-4684-9fb4-9123460b55f9&trackingId=UB7kHchYT7ufDqPybvsA7Q%3D%3D

Modality: Hybrid, Full-time
Location: Vancouver
Compensation: $155,575 - $175,161 / year

Key requirements:
- **4+ professional years of experience as a full-stack software developer**;
- **Experience with Javascript/Typescript**;
- **An ability to manage relationships and communication with many stakeholders, including internal colleagues, customers, and API integration partners**;
- **You have worked in a tech-focused company and better yet if you grew within that company**;
- You have a strong history of navigating the software problem-solving process, including engaging in discussions, exploring multiple solutions, and critically evaluating each option.
- A strong understanding of the business and strategic factors involved in software development projects, with the ability to prioritize tasks and accurately estimate the time needed to complete your work;

It will be considered a plus:
- **Knowledge of accessibility standards ADA, WCAG**;
- Experience working on SaaS platforms;
- Experience with **Docker**, Kubernetes and/or GCP;

### Screening

**About the company**

Spare is a Vancouver-based company (founded in 2015) that makes an end‑to‑end platform for on‑demand public transit. You provide everything in one system: rider apps for booking and tracking, real‑time dispatch and a control center for operations, driver tools, eligibility management, and analytics. Agencies like DART’s GoLink run on your platform. You’ve handled 25M+ rides. People seem to be highly satisfied with your service. In short, you build the apps and the control center that make on‑demand transit work for riders, drivers, and the city — and you deliver it as a full, configurable platform that integrates with other systems.  

**Why Spare?**

What interests me as a developer is the challenges of building accessible rider experiences, real‑time, map‑heavy UIs, and reliability under low‑connectivity conditions, preformance on mobile devices. This all sounds pretty challenging, but very exciting =) Also, I’ve focused my career on building products everyone can use (A11y). Applying that craft at a company highly prioritizing people with disabilities is exactly the mission-alignment I’m looking for.  

I want to join a team with a healthy engineering culture - collaborative, standards‑driven, and focused on quality - team that values engineering excellence similar to what I experienced at Kaspersky.  

**About me**

Bio: I’m a full‑stack developer with 6+ years of experience, I'm building accessible, reliable web products. I’ve worked across many technologies including JS, TS, React, Vue, Node.js, Python, PHP, and Drupal, and I’m comfortable jumping into new stacks when its needed. In my spare time I like to build small projects, experiment with new technologies, and learn new things (including things not related to web development - e.g. Godot). 

Having a master’s in Engineering, and after 6 years in oil and gas industry, I gradually moved into software development. 

LK: At **Kaspersky Lab**, I grew within the team from technical writer to developer - first by building an internal localization testing web service (Python/Flask/SQLite), then I was promoted to contributing features to the company's flagship KSC (React/TypeScript/Node.js-based web console used by enterprise customers). 

EW: At **Evolving Web**, I progressed from a simple front-end developer to full-stack/accessibility tech lead, delivering React/Vue/Drupal/PHP projects for government and universities, improving EW design system for accessibility, running a11y audits and real‑user testing, and mentoring teammates and clients.  

NOW: Now, as an independent contractor with **Nanofacile** (Concordia University professors), I contribute to scientific research projects in biotech, including data analysis and visualization.  

Collaboration: Throughout my career, I have collaborated closely with all sorts of stakeholders (clients, partners, teammates), and always focused to make communication simple and to make workflows better and more transparent for everybody.  

Goal: I want to join a mission‑driven team with a healthy engineering culture - collaborative, standards‑driven, and focused on quality. I’d like to keep learning, contribute, and help grow best practices in development, accessibility, and performance - ideally in an environment that values engineering excellence similar to what I experienced at Kaspersky.  

**Accessibility**

At Evolving Web, I made accessibility a core part of my work: our sites met Canadian legislation and WCAG 2.1/2.2 AA, and I helped bake a11y into the design system so components shipped accessible by default. I led 10+ audits and ran real‑user testing with people with disabilities and turned findings into practical fixes and design‑system updates — then summarized the lessons in an article. I also trained teams on simple, repeatable practices (semantic‑first components, keyboard/focus handling, screen reader basics, Storybook checks, and CI a11y gates), presented at events in Toronto, Ottawa, and Montreal (including a co‑talk with DubBot’s founder - Blaine Herman), and kept day‑to‑day quality high with semantic HTML, keyboard‑first testing, screen reader checks, and axe/Lighthouse. Projects included CIHI, HIROC, PEO, and CLC.

Howto: For accessibility metrics, I set a clear baseline (WCAG 2.1 AA, moving toward 2.2 AA) and make it measurable: automated checks (axe/Lighthouse/Dubbot/Siteimprove) run in CI with thresholds, Storybook a11y is required for shared components, and each release tracks before/after violations. Day to day, I keep a simple checklist (keyboard paths, focus order, landmarks/headings, labels/error summaries, contrast ratio checks), capture decisions, and report fixes back into the design system so improvements are shared across projects.  

WCAG (Web Content Accessibility Guidelines) — international standards for making digital content accessible to people with disabilities

**Collaboration / Communication**

I worked with government and university clients like CIHI, HIROC, PEO, and CLC to turn their goals and constraints into clear, buildable plans. Day to day, I coordinated with product, design, backend, QA, and API partners, kept scope and timelines on track, and translated feedback into actionable tickets. As a senior developer, I helped teammates, smoothed out the review process, and focused on delivering predictable results that stakeholders could trust.

Howto: I explain technical decisions using simple language, and sharing quick visuals (screenshots, or a 1–2 screen prototypes). I frame options with plain trade‑offs (impact, risk, effort), recommend a path, and capture decisions in brief notes so everyone stays aligned. For requirements, I rewrite feedback into clear acceptance criteria and success metrics, then close the loop with short demos to show progress and confirm fit.  

**Interesting project - PEO Chapters Map**

One of the most interesting projects I’ve worked on recently involved building a custom interactive map to display geographic boundaries of entities called “chapters” for PEO using Mapbox. The goal was to visualize regional divisions that didn’t align with standard postal codes or administrative boundaries.

I started by exploring ways to automate the generation of these custom regions. I built a script that queried the OpenStreetMap Nominatim API for city-level data and used Turf.js to combine and generate GeoJSON files. While the approach worked in principle, it turned out that the data was too incomplete - many smaller towns and villages were missing, which made the results unreliable.

From there, I looked into alternative data sources like Statistics Canada’s Census Subdivision files, but those also didn’t offer the precision we needed. Since we wanted to avoid paid solutions, I had to get creative.

Eventually, we sourced high-resolution PDF maps directly from the organization. I used geojson.io to manually trace and improve and digitize each chapter boundary. It was time-consuming, but it gave us the accuracy we needed to ensure the map aligned with the official chapter layouts and still performed well in the application.

It was a great mix of geospatial problem-solving, technical experimentation, and practical adaptation when automation didn’t quite work.

Reflection (If I had to do it again):
If I were to approach this project again, I’d start by clarifying requirements with the client right away — especially around accuracy versus automation — to set expectations earlier. I’d validate external data sources with a quick proof of concept and, if they didn’t meet the bar, move faster toward the manual digitization approach. The end result would be the same, but the process would be leaner, with clearer communication and less trial-and-error.
I’d also go with some JS framework instead of a vanilla JS solution.

**Interesting project - CLC A11y user testing**

I led accessibility testing with real users with disabilities to go beyond automated checks. We recruited participants (screen reader users, keyboard‑only, low‑vision), wrote realistic task scripts, and conducted the sessions. We uncovered issues that automated tools were not able to detect - confusing focus order, misleading content structure, weak headings and landmarks, unclear error messages, and dynamic content not announced to screen readers. Many isues arose from the carousel component not being intuitive - most of users haven't realized it's a carousel before we told them (you simply can't benchmark such things). I extracted the findings into a prioritized backlog and we've updated our design system accordingly, which raised the baseline across projects. I summarized the lessons in an article to help the team and clients understand why real‑user testing matters. 

This project is important because it gave me an unforgettable chance to watch my target audience (incl. people with disabilities) use something I built - insights no synthetic test could ever reveal.

**Why I left Evolving Web:**

Evolving Web has gone back to developing solely Drupal websites (I didn’t have any challenging projects for more than a year - only Drupal theming) so I’ve decided to move on with my career. Another move I was planning for months at that point was my move to Winnipeg. And, in one moment, this all just clicked for me, and I decided to quit.  

#### Questions for screening

1. What are the new products?
2. What technologies do you plan to use?
3. To what extent will I be expected to influence the architecture decisions?
4. How do engineers typically collaborate with other teams — do you engage engineers to shape product discussions, or mostly focus on implementation?

5. Is relocation mandatory, or other options exist? 
6. Can you walk me through the rest of the interview process? 