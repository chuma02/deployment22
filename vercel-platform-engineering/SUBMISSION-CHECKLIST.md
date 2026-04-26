# Submission Checklist - Platform Engineering Deployment

This file maps assignment requirements to repository artifacts.

## 1) Project Folder Requirement
Requirement: complete project folder named `vercel-platform-engineering` with deployment configs and CI/CD.

Evidence:
- `package.json`
- `next.config.mjs`
- `Dockerfile`
- `docker-compose.yml`
- `vercel.json`
- `netlify.toml`
- `amplify.yml`
- `.github/workflows/ci.yml`
- `.github/workflows/preview.yml`
- `.github/workflows/deploy-staging.yml`
- `.github/workflows/deploy-production.yml`
- `.github/workflows/rollback.yml`
- `.github/dependabot.yml`
- `.env.example`
- `.env.staging.example`
- `.env.production.example`

## 2) Production Excellence Scope
Requirement: zero-downtime-minded CI/CD, security/compliance, monitoring, global performance.

Evidence:
- CI quality gates and deployment workflows: `.github/workflows/*.yml`
- Health checks and smoke verification: `src/app/api/health/route.ts`, deploy workflow smoke steps
- Security headers and CSP: `next.config.mjs`
- Runtime env validation: `src/lib/env.ts`
- Error handling boundary: `src/app/error.tsx`
- Monitoring SLO/alerts/budgets: `monitoring/slo.yml`, `monitoring/alerts/prometheus-rules.yml`, `monitoring/lighthouse-budget.json`
- Operational playbooks: `docs/ROLLBACK.md`, `docs/INCIDENT-RESPONSE.md`

## 3) Documentation Requirement
Requirement: root docs covering deployment rationale, architecture, and engineering insights.

Evidence:
- `README.md` (technical setup, chosen platform rationale, architecture details)
- `DEPLOYMENT-INSIGHTS.md` (engineering learning journey and insights)

## 4) Screenshots Requirement
Requirement: 4 separate screenshot files in `screenshots/`.

Prepared guidance:
- `screenshots/CAPTURE-CHECKLIST.md`
- `screenshots/01-production-custom-domain-shotlist.md`
- `screenshots/02-cicd-pipeline-shotlist.md`
- `screenshots/03-editor-structure-shotlist.md`
- `screenshots/04-monitoring-global-shotlist.md`

Target screenshot filenames to add:
- `screenshots/01-production-custom-domain.png`
- `screenshots/02-cicd-pipeline-success.png`
- `screenshots/03-editor-project-structure.png`
- `screenshots/04-monitoring-multi-env-global.png`

## Final Verification
- [ ] All files above are present in `vercel-platform-engineering`
- [ ] Four required PNG screenshots are captured and saved with exact names
- [ ] Sensitive data is redacted in screenshots
