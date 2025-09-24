## INTERVIEW
Software Developer - Full Stack
$70,000–$80,000 CAD.

## MANTRAS:
- “They want me to succeed.”
- “I am prepared enough for this moment.”
- “The best I can do is show up as myself.”

## ABOUT ROCKETREZ:
RocketRez is a Manitoba-based SaaS company, you build a cloud platform for attractions and tour operators — things like zoos, aquariums, museums, and theme parks. Your system unifies ticketing, point-of-sale, retail, food & beverage, and guest management - all into one solution. You’ve grown quickly, recently raised major funding, and you are also expanding globally while staying rooted in Manitoba. Your focus is on improving guest experiences, helping operators scale, and providing strong data/analytics.

From what I understand, RocketRez is a SaaS platform made up of integrated modules with APIs available for integrations. So it’s more like a unified set of apps than just an API layer, which makes sense for attractions that need an all-in-one solution.

## WHY ROCKETREZ:
I like that RocketRez isn’t just a single app, but a unified platform combining ticketing, retail, and analytics. As a developer, that means tackling complex challenges — handling scalability during peak times, building modular features across different areas, and creating seamless integrations.

I’m also drawn to the company culture, which emphasizes collaboration, continuous improvement, and putting people first — values that really align with how I like to work.

## WHY ME:
I have over six years of experience as a web developer, I have a proven track record of building and maintaining scalable web applications. I worked on enterprise-level platforms, such as Kaspersky Security Center, which I believe is directly relevant to the challenges of developing a robust system like RocketRez platform. 

## SKILLS MATCH:
- Solid knowledge of core web technologies
- Experience with React, Vue, and Node.js
- Using AI tools to learn and increase productivity 
- Located in St-Pierre-Jolys
- "Familiarity with backend technologies such as Python, .NET, or similar, and relational databases (e.g., Postgres, SQL Server)." - Some experience with Backend development: Python(Flask), Node.js(Express), PHP(Drupal), SQLite DB, MongoDB, with curiosity to dive deeper and learn more
- My backend skills are a bit rusty and may need some refreshing, but I’m confident I can quickly get back up to speed.

## TYPES OF DBs:
- RELATIONAL (RDBMS/SQL): [PostgreSQL, MySQL/MariaDB, SQL Server, and Oracle]. They store data in structured tables with rows and columns, enforce relationships using keys. Best for highly structured data, strong consistency, and transactional systems like banking or ERP.
- DOCUMENT (NoSQL): [MongoDB, CouchDB, Amazon DocumentDB]. They store data as flexible JSON-like documents, making them great for semi-structured or evolving data such as user profiles, catalogs, and content management.
- KEY-VALUE (NoSQL): [Redis, Amazon DynamoDB]. These are simple but extremely fast, storing data as key–value pairs, often used for caching, session storage, and real-time leaderboards.

## ABOUT ME
Bio: I’m a full‑stack developer with 6+ years of experience, I'm building accessible, reliable web products. I’ve worked across many technologies including JS, TS, React, Vue, Node.js, Python, PHP, and Drupal, and I’m comfortable jumping into new stacks when its needed. In my spare time I like to build small projects, experiment with new technologies, and learn new things (including things not related to web development - e.g. Godot). 

Having a master’s in Engineering, and after 6 years in oil and gas industry, I gradually moved into software development. 

LK: At **Kaspersky Lab**, I grew within the team from technical writer to developer - first by building an internal localization testing web service (Python/Flask/SQLite), then I was promoted to contributing features to the company's flagship KSC (React/TypeScript/Node.js-based web console used by enterprise customers). 

EW: At **Evolving Web**, I progressed from a simple front-end developer to full-stack/accessibility tech lead, delivering React/Vue/Drupal/PHP projects for government and universities, improving EW design system for accessibility, running a11y audits and real‑user testing, and mentoring teammates and clients.  

NOW: Now, as an independent contractor with **Nanofacile** (Concordia University professors), I contribute to scientific research projects in biotech, including data analysis and visualization.  

Collaboration: Throughout my career, I have collaborated closely with all sorts of stakeholders (clients, partners, teammates), and always focused to make communication simple and to make workflows better and more transparent for everybody.  

Goal: I want to join a mission‑driven team with a healthy engineering culture - collaborative, standards‑driven, and focused on quality. I’d like to keep learning, contribute, and help grow best practices in development, accessibility, and performance - ideally in an environment that values engineering excellence similar to what I experienced at Kaspersky.  

## BACK-OFF RESPONSES:
- “That’s a great question. I don’t have the full answer off the top of my head…”
- “That’s an area I haven’t worked with directly, but I’m familiar with the concepts and how I’d go about learning it.”
- “I don’t know the exact answer, but here’s how I’d approach finding it...”


## PROJECT: Kaspersky Security Center Web Console

Kaspersky Security Center Web Console is a web-based interface for managing Kaspersky’s endpoint security solutions across an organization. It’s part of the Kaspersky Security Center (KSC), which is their centralized management platform for antivirus, endpoint protection, policy management, reporting, and other security tools.

1. COMPLEX, DATA-HEAVY UI
Challenge: The console shows hundreds or thousands of endpoints, each with statuses, alerts, and policies. Rendering this efficiently in the browser without lag is tricky.
Example: “I worked on optimizing the dashboard to handle thousands of devices, using virtualized lists and efficient state management to keep the UI responsive.”

2. REAL-TIME UPDATES / LIVE DATA
Challenge: Device statuses, alerts, and scan results change constantly. Keeping the UI updated in near real-time without overloading the server or browser.
Example: “Implemented WebSockets for live updates and debounced data refreshes, ensuring admins saw up-to-date info without slowing the console.”

3. CROSS-BROWSER COMPATIBILITY & ENTERPRISE CONSTRAINTS
Challenge: Corporate environments often run older browsers or strict security settings.
Example: “Ensured our app worked in IE11 and modern browsers, dealing with quirks like limited JS features, and polyfills.”

4. COMPLEX FORMS AND WORKFLOWS
Challenge: Admins configure policies, schedule scans, or deploy software. Forms often have many interdependent fields.
Example: “Built dynamic forms with proper validation and conditional logic, reducing admin errors and improving UX.”

5. SECURITY & PERMISSION HANDLING
Challenge: Web Console deals with sensitive security operations; you must handle roles, permissions, and prevent accidental actions.
Example: “Implemented role-based UI controls and client-side validation to prevent unauthorized actions.”

6. INTEGRATION WITH BACKEND APIs
Challenge: Working with complex REST APIs, sometimes with inconsistent data formats or slow responses.
Example: “Optimized API calls with caching, batching, and error handling to make the interface more responsive and reliable.”

## PROJECT: PEO Chapters Map

One of the most interesting projects I’ve worked on recently involved building a custom interactive map to display geographic boundaries of entities called “chapters” for PEO using Mapbox. The goal was to visualize regional divisions that didn’t align with standard postal codes or administrative boundaries.

I started by exploring ways to automate the generation of these custom regions. I built a script that queried the OpenStreetMap Nominatim API for city-level data and used Turf.js to combine and generate GeoJSON files. While the approach worked in principle, it turned out that the data was too incomplete - many smaller towns and villages were missing, which made the results unreliable.

From there, I looked into alternative data sources like Statistics Canada’s Census Subdivision files, but those also didn’t offer the precision we needed. Since we wanted to avoid paid solutions, I had to get creative.

Eventually, we sourced high-resolution PDF maps directly from the organization. I used geojson.io to manually trace and improve and digitize each chapter boundary. It was time-consuming, but it gave us the accuracy we needed to ensure the map aligned with the official chapter layouts and still performed well in the application.

It was a great mix of geospatial problem-solving, technical experimentation, and practical adaptation when automation didn’t quite work.

Reflection (If I had to do it again):
If I were to approach this project again, I’d start by clarifying requirements with the client right away — especially around accuracy versus automation — to set expectations earlier. I’d validate external data sources with a quick proof of concept and, if they didn’t meet the bar, move faster toward the manual digitization approach. The end result would be the same, but the process would be leaner, with clearer communication and less trial-and-error.
I’d also go with some JS framework instead of a vanilla JS solution.

## QUESTIONS FOR ROCKETREZ:
- Backend qualifications for this position?
- Customer-facing features that power the RocketRez platform - any examples?
- Do you get direct requests from clients, and if so, how are those balanced or prioritized against product feature development?

- What does your current tech stack look like on the front-end and back-end, and are there any planned migrations or modernizations coming up? Backend qualifications for this position? (My backend skills are a bit rusty and may need some refreshing, but I’m confident I can quickly get back up to speed.)
- How do teams organized and collaborate — is it cross-functional squads, or more specialized teams?


## AREAS OF IMPROVEMENT:
- What teams I liked to work with the most, and why?  
- Find better wording to explain my current status.
