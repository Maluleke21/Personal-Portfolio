# Hlavutelo Maluleke | Portfolio

I’m a data engineer and software developer based in Johannesburg. This portfolio showcases my work in data engineering, AI infrastructure, fintech prototypes, automation and full-stack development.

[Live portfolio](https://maluleke.netlify.app/) · [Selected projects](https://maluleke.netlify.app/project) · [Résumé](https://maluleke.netlify.app/resume)

## Featured projects

| Project | What I built |
| --- | --- |
| [VUTIVI](https://github.com/Maluleke21/VUTIVI) | Financial intelligence and RAG platform in development; local scaffold and planned architecture. |
| [Job Application MCP](https://github.com/Maluleke21/job-apply-mcp) | Python MCP server and scheduled vacancy discovery and application workflows. |
| PayDawg | Stablecoin checkout testnet prototype; private source. |
| [Healthcare_DB](https://github.com/Maluleke21/healthcare_db-etl-pipeline) | Python CDC healthcare ETL pipeline with PostgreSQL and Jupyter. |
| [FikelaXFit](https://fitforge-web-9td2.onrender.com) | Mobile-first fitness application with React, Express, Better Auth and PostgreSQL; private source. |
| Fredrose Security Services | Responsive React and TypeScript website; private source. |

## Run locally

The portfolio uses React, React Router, React-Bootstrap, and custom CSS. With Git, Node.js, and npm installed, run the following commands to check out the branch used for the current Netlify release.

```sh
git clone --branch update-portfolio-resume https://github.com/Maluleke21/Personal-Portfolio.git
cd Personal-Portfolio
npm ci --legacy-peer-deps
npm start
```

Open the development server at [localhost:3000](http://localhost:3000).

## Update the portfolio

| To update | Edit |
| --- | --- |
| Project descriptions and links | `src/components/Projects/Projects.js` |
| Project images | `src/Assets/Projects/` |
| Olive theme and layout | `src/style.css` and `src/index.css` |
| Résumé preview and download | Replace `public/Hlavutelo-Maluleke-CV.pdf`. Both use the same file. |

## Publish to Netlify

Run `npm run build`, then upload the generated `build/` folder to the existing **maluleke** project using Netlify Drop. The current release uses manual deployment. Keep `public/_redirects` in the source so direct links to `/project` and `/resume` work after deployment.
