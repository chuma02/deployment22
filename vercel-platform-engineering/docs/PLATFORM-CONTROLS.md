# Enterprise SaaS Platform Controls

## Multi-Tenant Isolation
- Tenant context required in every data query
- Automated tests must validate cross-tenant access denial
- Alerts on any tenant boundary violation metrics

## Identity and Access
- SSO with enterprise IdPs (SAML/OIDC)
- RBAC roles: Admin, Operator, Auditor, End User
- Privileged actions require audit logging

## Data Protection
- Encryption in transit (TLS 1.2+)
- Encryption at rest via cloud-managed KMS
- Data retention and deletion policies per tenant contract

## Audit and Reporting
- Immutable logs for auth, admin actions, and data exports
- Quarterly access reviews
- Compliance evidence archive per release
