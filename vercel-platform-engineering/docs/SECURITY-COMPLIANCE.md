# Security and Compliance Baseline (Enterprise SaaS)

## Security Controls
- Strict security headers and CSP in `next.config.mjs`
- Runtime env schema validation in `src/lib/env.ts`
- Centralized audit event logger in `src/lib/audit.ts`
- Container hardening with non-root runtime user in `Dockerfile`

## Compliance Mapping (Enterprise SaaS)
- SOC 2 CC6/CC7: access control, logging, and incident response
- ISO 27001 A.12/A.16: change management and incident handling
- GDPR-ready posture: data minimization in telemetry and privacy-safe analytics

## Authentication and Authorization Expectations
- Enforce SSO/SAML/OIDC at identity layer
- Require role-based access control at API boundaries
- Maintain tenant-scoped access enforcement and audit trails

## Vulnerability Management
- CI dependency audit (`npm run audit`) on every push
- Recommended add-on: CodeQL and Dependabot for static and dependency scanning
- Critical CVEs require patch SLA <= 24h
