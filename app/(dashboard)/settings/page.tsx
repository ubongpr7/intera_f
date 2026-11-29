"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  Bell,
  Check,
  ChevronRight,
  CreditCard,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { useGetCurrentEntitlementsQuery } from "@/redux/features/payment/paymentAPISlice"
import { useGetLoggedInUserQuery } from "@/redux/features/users/userApiSlice"

type NotificationPreferences = {
  operational: boolean
  security: boolean
  product: boolean
  marketing: boolean
}

const defaultPreferences: NotificationPreferences = {
  operational: true,
  security: true,
  product: true,
  marketing: false,
}

const preferenceRows: Array<{
  key: keyof NotificationPreferences
  title: string
  description: string
  icon: typeof Bell
}> = [
  { key: "operational", title: "Operational activity", description: "Stock alerts, approvals, imports, and workflow updates.", icon: Bell },
  { key: "security", title: "Security and access", description: "Sign-ins, password changes, and workspace access events.", icon: ShieldCheck },
  { key: "product", title: "Product updates", description: "Release notes and practical guidance for using Intera IMS.", icon: Mail },
  { key: "marketing", title: "Product announcements", description: "Occasional news, offers, and company updates.", icon: Mail },
]

const buildInitials = (firstName?: string, lastName?: string, email?: string) => {
  const parts = [firstName, lastName].filter(Boolean).map((part) => `${part}`.trim())
  if (parts.length) return parts.slice(0, 2).map((part) => part[0]?.toUpperCase()).join("")
  return email?.trim().charAt(0).toUpperCase() || "U"
}

const formatDate = (value?: string | Date | null) => {
  if (!value) return "Not set"
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(value))
}

export default function SettingsHubPage() {
  const { data: user, isLoading: isUserLoading } = useGetLoggedInUserQuery()
  const { data: entitlements, isLoading: isBillingLoading } = useGetCurrentEntitlementsQuery()
  const [preferences, setPreferences] = useState<NotificationPreferences>(defaultPreferences)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("intera-notification-preferences")
      if (!saved) return
      // Load browser-local preferences after hydration to avoid server/client markup drift.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPreferences({ ...defaultPreferences, ...JSON.parse(saved) })
    } catch {
      // Keep defaults when browser storage is unavailable or malformed.
    }
  }, [])

  const updatePreference = (key: keyof NotificationPreferences, checked: boolean) => {
    setPreferences((current) => {
      const next = { ...current, [key]: checked }
      try {
        window.localStorage.setItem("intera-notification-preferences", JSON.stringify(next))
      } catch {
        // The control remains usable when browser storage is unavailable.
      }
      return next
    })
  }

  const displayName = useMemo(
    () => [user?.first_name, user?.last_name].filter(Boolean).join(" ").trim() || user?.email || "Intera user",
    [user?.email, user?.first_name, user?.last_name],
  )
  const initials = buildInitials(user?.first_name, user?.last_name, user?.email)
  const plan = entitlements?.subscription?.plan
  const subscriptionStatus = entitlements?.subscription?.pending_cancellation ? "Scheduled to end" : entitlements?.subscription?.status === "TRIAL" ? "Trial" : "Active"

  return (
    <div className="settings-page mx-auto w-full max-w-[1440px] space-y-6 px-4 py-6 lg:px-8">
      <header className="flex flex-col gap-5 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-300">Account settings</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Make Intera work your way.</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">Keep your identity, notifications, and workspace billing in one place.</p>
        </div>
        <Badge variant="outline" className="w-fit border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-300">
          <Check className="mr-1.5 h-3.5 w-3.5" /> Account protected
        </Badge>
      </header>

      <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
        <aside className="lg:sticky lg:top-24">
          <nav aria-label="Settings sections" className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            {[
              ["profile", "Profile", UserRound],
              ["notifications", "Notifications", Bell],
              ["billing", "Billing", CreditCard],
            ].map(([id, label, Icon]) => {
              const SectionIcon = Icon as typeof UserRound
              return (
                <a key={id as string} href={`#${id}`} className="flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white">
                  <SectionIcon className="h-4 w-4" />
                  {label as string}
                </a>
              )
            })}
          </nav>
          <div className="mt-4 rounded-2xl border border-blue-200/70 bg-blue-50/70 p-4 dark:border-blue-400/20 dark:bg-blue-400/10">
            <LockKeyhole className="h-4 w-4 text-blue-600 dark:text-blue-300" />
            <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">Need workspace controls?</p>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">Manage staff, locations, and agent access from their dedicated admin pages.</p>
            <Link href="/profile/staff" className="mt-3 inline-flex items-center text-xs font-semibold text-blue-700 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200">Open workspace controls <ChevronRight className="ml-1 h-3.5 w-3.5" /></Link>
          </div>
        </aside>

        <main className="min-w-0 space-y-6">
          <section id="profile" aria-labelledby="profile-heading">
            <Card className="overflow-hidden border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <CardHeader className="border-b border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/70 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <CardTitle id="profile-heading" className="text-xl text-slate-950 dark:text-white">Your profile</CardTitle>
                  <CardDescription className="mt-2">The identity other people see across your Intera workspace.</CardDescription>
                </div>
                <Button asChild variant="outline" className="w-fit"><Link href="/user/settings">Edit profile <ChevronRight className="h-4 w-4" /></Link></Button>
              </CardHeader>
              <CardContent className="grid gap-6 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border border-slate-200 dark:border-slate-700">
                    <AvatarImage src={user?.picture ?? undefined} alt={displayName} />
                    <AvatarFallback className="bg-slate-900 text-lg font-semibold text-white dark:bg-blue-600">{initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    {isUserLoading ? <div className="h-5 w-36 animate-pulse rounded bg-slate-200 dark:bg-slate-800" /> : <p className="truncate text-lg font-semibold text-slate-950 dark:text-white">{displayName}</p>}
                    <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">{user?.role || "Workspace member"}</p>
                  </div>
                </div>
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Email</dt><dd className="mt-1 truncate text-sm font-medium text-slate-900 dark:text-slate-100">{user?.email || "Not available"}</dd></div>
                  <div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Phone</dt><dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{user?.phone || "Not added"}</dd></div>
                  <div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Security</dt><dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{user?.mfa_enabled || user?.has_setup_mfa ? "MFA enabled" : "Password protected"}</dd></div>
                  <div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Member since</dt><dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{formatDate(user?.date_joined)}</dd></div>
                </dl>
              </CardContent>
            </Card>
          </section>

          <section id="notifications" aria-labelledby="notifications-heading">
            <Card className="border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div><CardTitle id="notifications-heading" className="text-xl text-slate-950 dark:text-white">Notification preferences</CardTitle><CardDescription className="mt-2">Choose which updates you want to see while you work.</CardDescription></div>
                  <Bell className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-300" />
                </div>
              </CardHeader>
              <CardContent className="space-y-1 px-6 pb-6">
                {preferenceRows.map(({ key, title, description, icon: Icon }) => (
                  <div key={key} className="flex items-center justify-between gap-4 rounded-2xl border border-transparent px-3 py-4 transition-colors hover:border-slate-200 hover:bg-slate-50 dark:hover:border-slate-700 dark:hover:bg-slate-800/60">
                    <div className="flex min-w-0 items-start gap-3"><Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400" /><div className="min-w-0"><p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</p><p className="mt-1 text-sm leading-5 text-slate-500 dark:text-slate-400">{description}</p></div></div>
                    <Switch checked={preferences[key]} onCheckedChange={(checked) => updatePreference(key, checked)} aria-label={`Toggle ${title}`} />
                  </div>
                ))}
                <p className="pt-3 text-xs text-slate-500 dark:text-slate-400" role="status">Preferences are saved in this browser.</p>
              </CardContent>
            </Card>
          </section>

          <section id="billing" aria-labelledby="billing-heading">
            <Card className="border-slate-200 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <CardHeader className="border-b border-slate-200 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
                <div><CardTitle id="billing-heading" className="text-xl text-slate-950 dark:text-white">Billing and plan</CardTitle><CardDescription className="mt-2">Review your current workspace plan and payment settings.</CardDescription></div>
                <Button asChild className="w-fit"><Link href="/subscription">Manage billing <ChevronRight className="h-4 w-4" /></Link></Button>
              </CardHeader>
              <CardContent className="grid gap-4 p-6 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Current plan</p><p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">{isBillingLoading ? "Loading…" : plan?.name || "No plan selected"}</p></div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Status</p><p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">{isBillingLoading ? "Loading…" : entitlements?.subscription ? subscriptionStatus : "Not configured"}</p></div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70"><p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Access through</p><p className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">{isBillingLoading ? "Loading…" : formatDate(entitlements?.subscription?.access_until || entitlements?.subscription?.current_period_end)}</p></div>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  )
}
