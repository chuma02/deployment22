# Rollback Procedure

## Preconditions
- Known-good production deployment ID exists
- Production approval available in GitHub Environment

## Steps
1. Open Actions -> `Rollback Production`
2. Enter `target_deployment_id`
3. Execute workflow and validate `/api/health`
4. Confirm key user journeys and error-rate recovery

## Database Safety
- Use backward-compatible migrations
- Avoid destructive schema changes in same release as app rollout
- Gate migrations with manual approval for production

## Exit Criteria
- Error rate returns below 1%
- P95 latency under SLO
- No active tenant isolation or auth failures
