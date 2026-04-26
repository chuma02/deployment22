import { env } from "@/lib/env";

export default function HomePage() {
  return (
    <main>
      <h1>Enterprise SaaS Deployment Control Plane</h1>
      <p>
        This project demonstrates production deployment excellence with CI/CD, security,
        observability, and compliance-ready operations.
      </p>

      <section className="card">
        <h2>Environment</h2>
        <p>
          Active environment: <code>{env.NEXT_PUBLIC_ENVIRONMENT}</code>
        </p>
        <p>
          Tenant isolation mode: <code>{env.TENANT_ISOLATION_MODE}</code>
        </p>
      </section>

      <section className="card">
        <h2>Operational Endpoints</h2>
        <ul>
          <li>
            Health check: <code>/api/health</code>
          </li>
          <li>
            Deployment docs: <code>README.md</code>, <code>DEPLOYMENT-INSIGHTS.md</code>
          </li>
        </ul>
      </section>
    </main>
  );
}
