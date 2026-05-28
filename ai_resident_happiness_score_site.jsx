import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Building2, SmilePlus, AlertTriangle, Wrench, TrendingUp, Users, MessageSquareText, ShieldCheck, ArrowRight, Sparkles, PhoneCall, Mail, CalendarDays } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const residents = [
  {
    name: "Avery Johnson",
    unit: "A-204",
    score: 92,
    status: "Happy",
    risk: "Low",
    issue: "Positive survey feedback and fast maintenance resolution.",
    action: "Send renewal appreciation message.",
    trend: "+6%",
  },
  {
    name: "Maya Thompson",
    unit: "B-118",
    score: 64,
    status: "Watch",
    risk: "Medium",
    issue: "Two parking complaints and slower response sentiment.",
    action: "Offer parking follow-up and manager check-in.",
    trend: "-14%",
  },
  {
    name: "Daniel Kim",
    unit: "C-330",
    score: 41,
    status: "At Risk",
    risk: "High",
    issue: "Repeated HVAC tickets and negative maintenance comments.",
    action: "Prioritize maintenance and offer renewal incentive.",
    trend: "-31%",
  },
];

const insights = [
  "Resident happiness dropped 8% this week, mostly from delayed HVAC repairs.",
  "Parking complaints are 2.4x higher in Building B than the property average.",
  "Residents with same-day maintenance follow-ups are 36% more likely to renew.",
];

const features = [
  {
    icon: MessageSquareText,
    title: "Sentiment Analysis",
    text: "Analyze emails, chats, surveys, and maintenance notes to understand resident mood before issues become bad reviews.",
  },
  {
    icon: Wrench,
    title: "Maintenance Impact Score",
    text: "Track repeat tickets, response time, unresolved issues, and emergency repairs that affect satisfaction.",
  },
  {
    icon: TrendingUp,
    title: "Renewal Risk Prediction",
    text: "Predict which residents may move out and explain the top reasons behind the risk.",
  },
  {
    icon: ShieldCheck,
    title: "Reputation Risk Alerts",
    text: "Flag residents likely to leave negative reviews so teams can intervene early and protect occupancy.",
  },
];

function ScoreBadge({ score }) {
  const label = score >= 80 ? "Excellent" : score >= 60 ? "Needs attention" : "High risk";
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-16 w-16 rounded-full bg-slate-100 grid place-items-center">
        <div className="text-xl font-bold text-slate-950">{score}</div>
        <div className="absolute inset-0 rounded-full ring-4 ring-slate-200" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-950">{label}</p>
        <p className="text-xs text-slate-500">AI Happiness Score</p>
      </div>
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    return residents.filter((r) => `${r.name} ${r.unit} ${r.status}`.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,.24),transparent_35%),radial-gradient(circle_at_left,rgba(59,130,246,.18),transparent_35%)]" />
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 shadow-lg">
              <SmilePlus className="h-6 w-6" />
            </div>
            <div>
              <p className="font-bold tracking-tight">ResidentPulse AI</p>
              <p className="text-xs text-slate-300">Happiness intelligence for apartments</p>
            </div>
          </div>
          <Button className="rounded-2xl bg-white text-slate-950 hover:bg-slate-100">Request Demo</Button>
        </nav>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-10 lg:grid-cols-2 lg:pt-16">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200">
              <Sparkles className="h-4 w-4" /> AI for retention, reviews, and resident experience
            </div>
            <h1 className="max-w-3xl text-5xl font-black tracking-tight md:text-7xl">
              Predict unhappy residents before they move out.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              ResidentPulse AI turns maintenance history, messages, surveys, complaints, and engagement into a clear happiness score with recommended actions for property managers.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="rounded-2xl bg-teal-300 px-6 py-6 text-slate-950 hover:bg-teal-200">
                Start with a property demo <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-2xl border-white/20 bg-white/5 px-6 py-6 text-white hover:bg-white/10">
                View dashboard
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
            <Card className="rounded-[2rem] border-white/10 bg-white/10 text-white shadow-2xl backdrop-blur">
              <CardContent className="p-5">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-300">Property Health</p>
                    <h2 className="text-2xl font-bold">The Falls Apartments</h2>
                  </div>
                  <div className="rounded-2xl bg-teal-300 px-4 py-2 text-sm font-bold text-slate-950">78 / 100</div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-3xl bg-white p-4 text-slate-950">
                    <Users className="mb-2 h-5 w-5" />
                    <p className="text-2xl font-black">312</p>
                    <p className="text-xs text-slate-500">Residents tracked</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 text-slate-950">
                    <AlertTriangle className="mb-2 h-5 w-5" />
                    <p className="text-2xl font-black">24</p>
                    <p className="text-xs text-slate-500">At-risk residents</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 text-slate-950">
                    <Building2 className="mb-2 h-5 w-5" />
                    <p className="text-2xl font-black">91%</p>
                    <p className="text-xs text-slate-500">Renewal outlook</p>
                  </div>
                </div>
                <div className="mt-4 rounded-3xl bg-slate-950/70 p-4">
                  <p className="mb-3 text-sm font-semibold text-slate-200">AI Insights</p>
                  <div className="space-y-3">
                    {insights.map((item) => (
                      <div key={item} className="rounded-2xl bg-white/10 p-3 text-sm text-slate-200">{item}</div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-teal-600">Live Dashboard</p>
              <h2 className="text-4xl font-black tracking-tight">Resident happiness at a glance</h2>
              <p className="mt-3 max-w-2xl text-slate-600">Managers can quickly see who is happy, who needs attention, and what action to take next.</p>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border bg-white px-4 py-3 shadow-sm">
              <Search className="h-4 w-4 text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search resident or unit" className="outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {filtered.map((resident) => (
              <Card key={resident.name} className="rounded-[1.75rem] border-slate-200 shadow-sm transition hover:shadow-xl">
                <CardContent className="p-6">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-black">{resident.name}</h3>
                      <p className="text-sm text-slate-500">Unit {resident.unit}</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{resident.status}</span>
                  </div>
                  <ScoreBadge score={resident.score} />
                  <div className="mt-6 space-y-3 text-sm">
                    <div className="rounded-2xl bg-slate-50 p-4">
                      <p className="font-bold">Reason</p>
                      <p className="mt-1 text-slate-600">{resident.issue}</p>
                    </div>
                    <div className="rounded-2xl bg-teal-50 p-4">
                      <p className="font-bold">Recommended Action</p>
                      <p className="mt-1 text-slate-700">{resident.action}</p>
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between text-sm">
                    <span className="text-slate-500">30-day trend</span>
                    <span className="font-black">{resident.trend}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 text-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-teal-600">What it includes</p>
            <h2 className="text-4xl font-black tracking-tight">Built for property managers, not data scientists</h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="rounded-[1.75rem] border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-slate-950 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-black">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 text-slate-950">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-teal-300">Manager Copilot</p>
            <h2 className="text-4xl font-black tracking-tight">AI tells your team what to do next.</h2>
            <p className="mt-4 text-slate-300">Instead of just showing numbers, the platform creates specific resident retention plays.</p>
            <div className="mt-8 space-y-4">
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="font-bold">High-risk resident detected</p>
                <p className="mt-2 text-sm text-slate-300">Daniel Kim has repeated HVAC complaints and a 41 happiness score. Recommended: manager call, priority repair, renewal credit.</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5">
                <p className="font-bold">Property issue cluster</p>
                <p className="mt-2 text-sm text-slate-300">Building B parking complaints increased this month. Recommended: audit reserved spots and send policy clarification.</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] bg-teal-50 p-8">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-teal-700">Revenue model</p>
            <h2 className="text-4xl font-black tracking-tight">Designed for monthly SaaS pricing.</h2>
            <div className="mt-8 grid gap-4">
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="font-black">Starter</p>
                <p className="text-3xl font-black">$299/mo</p>
                <p className="text-sm text-slate-600">For small properties that want resident scoring and alerts.</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="font-black">Growth</p>
                <p className="text-3xl font-black">$799/mo</p>
                <p className="text-sm text-slate-600">For multi-building properties with analytics and manager recommendations.</p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm">
                <p className="font-black">Portfolio</p>
                <p className="text-3xl font-black">Custom</p>
                <p className="text-sm text-slate-600">For property groups that need multiple properties and reporting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/10 p-8 text-center shadow-2xl">
          <h2 className="text-4xl font-black tracking-tight">Turn resident experience into measurable retention.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">ResidentPulse AI helps property teams reduce move-outs, prevent bad reviews, and act before small issues become expensive problems.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button className="rounded-2xl bg-teal-300 px-6 py-6 text-slate-950 hover:bg-teal-200">
              <CalendarDays className="mr-2 h-4 w-4" /> Book demo
            </Button>
            <Button variant="outline" className="rounded-2xl border-white/20 bg-white/5 px-6 py-6 text-white hover:bg-white/10">
              <Mail className="mr-2 h-4 w-4" /> Contact sales
            </Button>
            <Button variant="outline" className="rounded-2xl border-white/20 bg-white/5 px-6 py-6 text-white hover:bg-white/10">
              <PhoneCall className="mr-2 h-4 w-4" /> Call property expert
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
