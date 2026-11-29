import Link from "next/link";
import { ArrowLeft, ArrowRight, Bot, CheckCircle2, KeyRound, ShieldCheck, Terminal } from "lucide-react";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { CodeBlock } from "@/components/landing/CodeBlock";

export const metadata = {
  title: "Connect Intera to an AI client | Intera IMS",
  description: "Connect an approved Intera workspace to Codex, Claude, or another MCP-compatible AI client.",
  alternates: { canonical: "/docs/mcp" },
};

const steps = [
  {
    number: "01",
    icon: Terminal,
    title: "Install the Intera CLI",
    body: "Install the customer-facing bridge on the machine where your AI client runs.",
    command: "python3 -m pip install --upgrade intera-cli",
  },
  {
    number: "02",
    icon: KeyRound,
    title: "Authorize a workspace",
    body: "Sign in through the branded browser flow and choose the workspace the client may use.",
    command: "intera login",
  },
  {
    number: "03",
    icon: Bot,
    title: "Connect your AI client",
    body: "Register the Intera stdio bridge in Codex, Claude, or another MCP-compatible client.",
    command: "intera mcp serve",
  },
];

export default function McpDocsPage() {
  return (
    <div className="landing-page min-h-dvh">
      <LandingHeader />
      <main className="landing-hero text-gray-900 dark:text-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition motion-safe:active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300">
            <ArrowLeft className="h-4 w-4" /> Back to Intera IMS
          </Link>

          <div className="mt-12 max-w-4xl">
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">Clear operations from your AI client.</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300">
              Connect an approved Intera workspace to Codex, Claude, or another MCP-compatible client. The client can discover safe tools, answer operational questions, and work through confirmation-protected workflows using your existing workspace permissions.
            </p>
          </div>

          <section className="mt-12 grid gap-5 lg:grid-cols-3" aria-label="Connection steps">
            {steps.map(({ number, icon: Icon, title, body, command }) => (
              <article key={number} className="rounded-3xl border border-white/10 bg-white/[0.09] p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-emerald-300">{number}</span>
                  <Icon className="h-5 w-5 text-blue-200" />
                </div>
                <h2 className="mt-8 text-xl font-semibold">{title}</h2>
                <p className="mt-3 min-h-14 text-sm leading-6 text-slate-300">{body}</p>
                <code className="mt-6 block overflow-x-auto rounded-xl border border-white/10 bg-gray-950 px-3 py-3 text-xs leading-5 text-blue-100">{command}</code>
              </article>
            ))}
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
              <article className="rounded-3xl border border-blue-200/20 bg-slate-950 p-6 text-gray-50 sm:p-8">
              <p className="text-xs font-bold text-emerald-300">Client configuration</p>
              <h2 className="mt-4 text-2xl font-semibold">Add Intera to an MCP client</h2>
              <p className="mt-3 text-sm leading-6 text-slate-300">The client launches the local bridge. Authentication and workspace selection happen through Intera, not inside the client configuration file.</p>
              <div className="mt-6"><CodeBlock language="json" code={`{
  "mcpServers": {
    "intera": {
      "command": "intera",
      "args": ["mcp", "serve"]
    }
  }
}`} /></div>
              <p className="mt-4 text-xs leading-5 text-slate-400">Use this configuration to connect your live Intera workspace to your preferred AI client.</p>
            </article>

            <article className="rounded-3xl border border-white/10 bg-white/[0.09] p-6 sm:p-8">
              <p className="text-xs font-bold text-blue-200">Security boundary</p>
              <h2 className="mt-4 text-2xl font-semibold">Access stays governed.</h2>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-300">
                {[
                  "Workspace-scoped authorization is checked before access is issued.",
                  "The default profile exposes safe tools and hides direct mutation tools.",
                  "Mutating workflows can require explicit confirmation before execution.",
                  "Actions remain subject to the user's Intera permissions and audit controls.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" /><span>{item}</span></li>
                ))}
              </ul>
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-emerald-300/15 bg-emerald-300/10 p-4 text-sm text-emerald-100">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" />
                <span>Disconnect or revoke the workspace permission when the client should no longer have access.</span>
              </div>
            </article>
          </section>

          <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.09] p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <p className="text-xs font-bold text-blue-200">Diagnostics</p>
                <h2 className="mt-4 text-2xl font-semibold">Check the connection before handing it to an agent.</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">Use the CLI diagnostics to verify authentication, service connectivity, and safe tool discovery without applying a business mutation.</p>
              </div>
              <CodeBlock language="bash" code={["intera status", "intera doctor", "intera mcp tools --json", "intera mcp smoke --json"]} />
            </div>
          </section>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-emerald-300 px-5 py-3 text-sm font-semibold text-gray-950 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300">Talk to the Intera team <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/#demo" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-gray-100 transition hover:bg-white/[0.1]">See the AI demo <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
