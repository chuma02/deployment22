# 02 CI/CD Pipeline Shot List

Save final image as: `02-cicd-pipeline-success.png`

## What Must Be Visible
- GitHub Actions workflow run (or equivalent CI/CD system) in `success` state.
- Pipeline stages showing automated checks:
  - lint
  - typecheck
  - tests
  - build
  - deploy (staging or production)
- Deployment verification step (health check/smoke test) successful.

## Recommended Framing
- Include workflow name and commit SHA/branch.
- Ensure green checks are visible for quality gates and deploy jobs.

## Evidence Strengtheners
- Capture production workflow (`deploy-production.yml`) success with run timestamp.
- If available, include environment protection/approval step completion.
