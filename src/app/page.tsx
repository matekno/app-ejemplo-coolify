import CounterClient from "./components/CounterClient";

export const dynamic = "force-dynamic";

function Badge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
        ok
          ? "bg-ok/20 text-ok"
          : "bg-fail/20 text-fail"
      }`}
    >
      {label}
    </span>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-border bg-surface p-4">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  const buildSha = process.env.NEXT_PUBLIC_BUILD_SHA || "dev";
  const buildTime = process.env.NEXT_PUBLIC_BUILD_TIME || "unknown";
  const appName = process.env.NEXT_PUBLIC_APP_NAME || "(not set)";
  const hasSecret = !!process.env.SECRET_TOKEN;
  const serverTime = new Date().toISOString();
  const nodeVersion = process.version;

  return (
    <main className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">
        🚀 Coolify Deploy Check
      </h1>

      <Section title="Build Info">
        <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <span className="text-muted">Commit SHA</span>
          <span className="font-mono">{buildSha}</span>
          <span className="text-muted">Build Time</span>
          <span className="font-mono">{buildTime}</span>
          <span className="text-muted">Node</span>
          <span className="font-mono">{nodeVersion}</span>
        </div>
      </Section>

      <Section title="Env Vars">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-mono">NEXT_PUBLIC_APP_NAME</span>
            <Badge ok={!!process.env.NEXT_PUBLIC_APP_NAME} label={appName} />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono">SECRET_TOKEN</span>
            <Badge ok={hasSecret} label={hasSecret ? "present" : "missing"} />
          </div>
        </div>
      </Section>

      <Section title="Health Check">
        <p className="text-sm">
          <a href="/api/health" className="text-blue-400 underline hover:text-blue-300">
            GET /api/health
          </a>
        </p>
      </Section>

      <Section title="Server Time (SSR)">
        <p className="font-mono text-sm">{serverTime}</p>
        <p className="mt-1 text-xs text-muted">
          Should change on every request — confirms dynamic rendering.
        </p>
      </Section>

      <Section title="In-Memory Counter">
        <CounterClient />
      </Section>
    </main>
  );
}