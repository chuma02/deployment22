# Environment Strategy

## Environments
- Development: local coding and fast iteration
- Staging: production-like validation with sanitized integration data
- Production: customer-facing, change-controlled environment

## Promotion Flow
1. Feature branch -> preview deployment (automatic)
2. Merge into `develop` -> staging deployment + smoke tests
3. Merge into `main` -> production deployment with required approvals

## Deployment Pattern
- Primary strategy: blue-green deployment using prebuilt immutable artifacts
- Fallback strategy: canary rollout using `FEATURE_CANARY_ROLLOUT` flag
- Rollback strategy: promote previous healthy deployment ID via workflow dispatch

## Configuration and Secrets
- Secrets managed in GitHub Environments and hosting platform secret stores
- No secrets committed to source control
- Environment parity preserved through shared schema validation in `src/lib/env.ts`
