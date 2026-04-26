# 04 Monitoring Multi-Environment and Global Regions Shot List

Save final image as: `04-monitoring-multi-env-global.png`

## What Must Be Visible
- Monitoring dashboard showing at least:
  - environment split: `staging` and `production`
  - global region split (for example: `us-east`, `eu-west`, `ap-south`)
  - key metrics: latency, error rate, availability/SLO
- Alerting status or active alert panel.

## Recommended Panels
- P95 latency by environment and region
- Error rate trend by deployment version
- Availability/SLO gauge
- Web Vitals trend (LCP, CLS, INP)

## Evidence Strengtheners
- Include dashboard time range and current timestamp.
- Include deployment marker annotations if your monitoring tool supports them.
