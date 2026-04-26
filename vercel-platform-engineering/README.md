# Vercel Platform Engineering

Production-ready Next.js Enterprise SaaS deployment blueprint with CI/CD automation, security hardening, observability, and multi-environment delivery.

## Deployment Rationale (Chosen Platform)
This implementation is intentionally optimized for an `Enterprise SaaS` product where uptime, tenant safety, and auditability are non-negotiable.
- Why Enterprise SaaS: it requires strict access controls, predictable release quality, and traceable operations across multiple customers.
- Why this deployment shape: separating CI, preview, staging, production, and rollback workflows reduces blast radius and improves recovery speed.
- Why multi-target hosting support: Vercel, Netlify, Amplify, and Docker portability lowers platform risk and supports enterprise procurement constraints.

## Platform Focus
- Domain: Enterprise SaaS
- Core objective: reliable, secure, globally performant deployment lifecycle
- Compliance posture: auditability, least-privilege access, tenant-safe operations

## Stack
- Next.js 15 + React 19 + TypeScript
- Vercel, Netlify, AWS Amplify deployment targets
- Docker containerization for portable runtime
- GitHub Actions for CI/CD and rollout orchestration
- Sentry + OpenTelemetry hooks for error/performance telemetry
- Lighthouse CI budgets for performance guardrails

## Technical Setup
### Prerequisites
- Node.js `20+`
- npm `10+`
- Optional: Docker Desktop

### Install And Run
```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Production Build Verification
```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Project Structure
- `src/app/`: Next.js app router pages and API routes
- `src/lib/env.ts`: environment validation
- `src/lib/audit.ts`: structured audit logging helper
- `.github/workflows/`: CI, preview, staging, production, rollback
- `monitoring/`: SLOs, alerts, performance budgets and dashboards
- `docs/`: environment strategy, security controls, incident response, rollback runbook
- `Dockerfile`, `docker-compose.yml`, `vercel.json`, `netlify.toml`, `amplify.yml`: deployment configs

## Architecture Details
### Runtime Architecture
- Next.js App Router renders the control-plane UI and serves the operational API.
- `src/app/api/health/route.ts` provides a liveness endpoint for deploy smoke tests and uptime probes.
- `src/app/error.tsx` catches runtime failures gracefully at the route boundary.

### Configuration Architecture
- `src/lib/env.ts` validates runtime environment configuration at startup.
- Environment templates enforce consistent key names across `dev`, `staging`, and `production`.
- Secret values are injected at deploy time via provider-managed secret stores.

### Delivery Architecture
- Pull request and push events trigger quality gates in `.github/workflows/ci.yml`.
- Environment promotion is handled by dedicated staging and production workflows.
- `rollback.yml` provides a controlled rollback procedure for failed releases.

### Observability Architecture
- Sentry client/server configs capture production exceptions and traces.
- `monitoring/slo.yml` and `monitoring/alerts/prometheus-rules.yml` define SLOs and alert thresholds.
- Lighthouse budget checks enforce frontend performance constraints before promotion.

## Environment Management
Environment templates are provided:
- `.env.example`
- `.env.staging.example`
- `.env.production.example`

Copy one template per environment and configure platform secrets securely in your deployment provider.

Required variables include:
- `NODE_ENV`
- `NEXT_PUBLIC_ENVIRONMENT`
- `NEXT_PUBLIC_APP_URL`
- `SENTRY_DSN`
- `SENTRY_AUTH_TOKEN`
- `AUDIT_LOG_LEVEL`
- `HEALTHCHECK_TOKEN`

For a production custom domain, set:
- `NEXT_PUBLIC_APP_URL=https://www.myapp.dev`
- `API_BASE_URL=https://www.myapp.dev/api`

## Local Development
```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Quality Gates
```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run audit
npm run lighthouse:budget
```

## CI/CD Workflows
- `ci.yml`: lint, typecheck, tests, build, dependency audit, CodeQL analysis
- `preview.yml`: branch-based preview deployment checks
- `deploy-staging.yml`: staging deploy + smoke checks
- `deploy-production.yml`: production deploy + health validation
- `rollback.yml`: controlled rollback workflow
- `dependabot.yml`: dependency update automation

## Deployment Targets
### Vercel
- Uses `vercel.json` and GitHub Actions deploy jobs.
- Configure project env vars and secrets (`VERCEL_TOKEN`, `PRODUCTION_HEALTHCHECK_URL`, etc.).

### Netlify
- Uses `netlify.toml` for build and route handling.

### AWS Amplify
- Uses `amplify.yml` for build and artifact settings.

### Docker
```bash
docker build -t vercel-platform-engineering .
docker run -p 3000:3000 --env-file .env.production vercel-platform-engineering
```

## Monitoring and Reliability
- Health endpoint: `GET /api/health`
- Error boundary: `src/app/error.tsx`
- SLO definitions: `monitoring/slo.yml`
- Alert rules: `monitoring/alerts/prometheus-rules.yml`
- KPI dashboard design: `monitoring/dashboard-kpis.md`
- Performance budget: `monitoring/lighthouse-budget.json`

## Security and Compliance Controls
- Security headers and CSP in `next.config.mjs`
- Runtime config validation in `src/lib/env.ts`
- Audit trail helper in `src/lib/audit.ts`
- Operational policy docs:
  - `docs/SECURITY-COMPLIANCE.md`
  - `docs/PLATFORM-CONTROLS.md`
  - `docs/INCIDENT-RESPONSE.md`
  - `docs/ROLLBACK.md`
  - `docs/ENVIRONMENT-STRATEGY.md`

## Screenshots Submission
Place required screenshots in `screenshots/`:
- Running production app with custom domain
- CI/CD pipeline execution
- Code editor project structure
- Monitoring dashboards across environments/regions

## Notes
This repository is intentionally focused on enterprise deployment excellence and operational readiness rather than product feature breadth.
