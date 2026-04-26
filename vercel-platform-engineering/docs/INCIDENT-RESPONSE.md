# Incident Response Runbook

## Severity Levels
- Sev1: full outage, data exposure risk, tenant isolation failure
- Sev2: degraded performance or partial business impact
- Sev3: non-critical defects with workaround

## Initial Response (First 15 Minutes)
1. Confirm impact through health checks, error rates, and customer reports
2. Page on-call engineer and incident commander
3. Freeze production deployments
4. Initiate rollback workflow if user impact is active

## Communication
- Internal updates every 15 minutes for Sev1
- Customer status update within 30 minutes for Sev1 incidents

## Containment and Recovery
- Roll back to prior stable deployment
- Disable risky feature flags
- Rotate credentials if compromise is suspected

## Post-Incident
- Complete RCA within 48 hours
- Track remediation actions with owners and due dates
- Update monitoring alerts to prevent recurrence
