# Harsh Khamkar — Applied Intelligence & Systems Lab

Personal portfolio and project index for **Harsh Khamkar**, a B.Tech Data Science student at Universal AI University (expected graduation: 2028).

The portfolio presents work across applied AI, machine learning research, agentic systems, data analytics, and software engineering. Project status and claims are maintained in the source data and should be read alongside each linked repository.

**Live portfolio:** https://portfolio-tau-ebon-86.vercel.app/#depot  
**GitHub profile:** https://github.com/harshkhamkar26

## Portfolio direction

The portfolio is organized around four applied disciplines:

1. **Trustworthy ML & Explainable AI** — model evaluation, imbalance-aware learning, optimization, and SHAP-based interpretation.
2. **Agentic and Applied AI** — evidence-grounded decision support, autonomous-system architecture, and multilingual communication assistance.
3. **Data & Business Intelligence** — SQL, data preparation, dashboarding, and business reporting.
4. **Software and Product Engineering** — web applications, API-backed prototypes, and campus technology projects.

The portfolio distinguishes implemented applications from research in progress, architecture proposals, and manuscripts under review.

## Technology

- Next.js 16 App Router
- React 19 and TypeScript
- Tailwind CSS v4
- Framer Motion and GSAP
- Three.js, React Three Fiber, and Drei
- Recharts
- ESLint and TypeScript

## Run locally

Requirements: a supported Node.js LTS release and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validate before deployment

```bash
npm run lint
npm run build
```

Resolve lint, type, and build errors before publishing. The build has not been represented as passing unless it has been run in the target environment.

## Content source files

| File | Responsibility |
|---|---|
| src/lib/data/site.ts | Identity, navigation, profile, experience, leadership and research metadata |
| src/lib/data/projects.ts | Project descriptions, status, technologies, links and featured work |
| src/lib/data/skills.ts | Skill categories and evidence descriptions |

When updating project content:

- Link to the actual repository.
- Use evidence-backed descriptions and metrics.
- Mark research as research; do not present proposed features as implemented.
- Keep manuscript status accurate (submitted / under review is not accepted or published).
- Do not publish private internship data, credentials, or restricted datasets.
- Avoid skill proficiency percentages unless they are backed by a defined assessment.

## Resume

The site references a resume asset under the public directory. Add or replace the PDF only with the latest approved resume and confirm the download route before deployment.

## Deployment

The repository is configured as a Next.js application and can be deployed to Vercel. Confirm the configured project root, environment variables, build output, and deployment status in the Vercel project before announcing a production update.

## Maintainer

**Harsh Khamkar**  
[GitHub](https://github.com/harshkhamkar26) · [LinkedIn](https://www.linkedin.com/in/harsh-khamkar-b4a54a32a/)
