'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode, ComponentProps } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Grid } from '@astryxdesign/core/Grid';
import { Table, pixel, proportional } from '@astryxdesign/core/Table';
import type { TableColumn } from '@astryxdesign/core/Table';
import { HStack, VStack } from '@astryxdesign/core/Layout';
import { Heading, Text } from '@astryxdesign/core/Text';
import { BellIcon, BuildingOffice2Icon, ChartBarIcon, CheckCircleIcon, ChevronRightIcon, ClockIcon, ComputerDesktopIcon, MagnifyingGlassIcon, PlusIcon, Squares2X2Icon, WrenchScrewdriverIcon } from '@heroicons/react/24/outline';

const tickets = [
  { id: 'OPS-1042', title: 'Meeting room display not working', team: 'Facilities', requester: 'Maya Patel', age: '18 min ago', priority: 'High', status: 'New', initials: 'MP' },
  { id: 'OPS-1041', title: 'VPN disconnects during calls', team: 'IT Support', requester: 'Jordan Lee', age: '42 min ago', priority: 'Normal', status: 'In progress', initials: 'JL' },
  { id: 'OPS-1039', title: 'Reimbursement status query', team: 'Finance', requester: 'Sam Rivera', age: '2 hours ago', priority: 'Low', status: 'Waiting', initials: 'SR' },
  { id: 'OPS-1037', title: 'Badge access for west entrance', team: 'Facilities', requester: 'Alex Morgan', age: '3 hours ago', priority: 'Normal', status: 'Assigned', initials: 'AM' },
];

type TicketRow = (typeof tickets)[number] & Record<string, unknown>;
const ticketColumns: TableColumn<TicketRow>[] = [
  { key: 'title', header: 'Ticket', width: proportional(2), renderCell: (ticket) => <VStack gap={0}><Text weight="bold">{ticket.title}</Text><Text type="supporting" color="secondary">{ticket.id}</Text></VStack> },
  { key: 'team', header: 'Team', width: proportional(1) },
  { key: 'requester', header: 'Requester', width: proportional(1.2), renderCell: (ticket) => <HStack gap={2} vAlign="center"><Text className="grid size-7 place-items-center rounded-full bg-muted text-xs font-semibold text-secondary">{ticket.initials}</Text><Text>{ticket.requester}</Text></HStack> },
  { key: 'priority', header: 'Priority', width: pixel(88), renderCell: (ticket) => <Text><em className="rounded-full bg-warning-muted px-2 py-1 text-xs font-medium text-warning not-italic">{ticket.priority}</em></Text> },
  { key: 'status', header: 'Status', width: pixel(112), renderCell: (ticket) => <Text><em className="rounded-full bg-info-muted px-2 py-1 text-xs font-medium text-info not-italic">{ticket.status}</em></Text> },
  { key: 'age', header: 'Updated', width: pixel(110) },
];

const navItems = [
  { label: 'Overview', icon: Squares2X2Icon, active: true },
  { label: 'All tickets', icon: ClipboardIcon, count: '24' },
  { label: 'Triage queue', icon: ClockIcon, count: '6' },
  { label: 'Teams', icon: BuildingOffice2Icon },
  { label: 'Reports', icon: ChartBarIcon },
];

function ClipboardIcon(props: ComponentProps<'svg'>) {
  return <WrenchScrewdriverIcon {...props} />;
}

export default function DashboardPage() {
  const router = useRouter();
  const demoUser = typeof window === 'undefined' ? '' : sessionStorage.getItem('opsdesk-demo-user') || '';
  const firstName = demoUser.split('@')[0]?.split(/[._-]/)[0] || 'Morgan';

  return (
    <main className="grid min-h-screen grid-cols-[240px_minmax(0,1fr)] bg-body text-primary max-md:grid-cols-1">
      <aside className="sticky top-0 flex h-screen flex-col gap-6 border-r border-border bg-surface p-4 max-md:static max-md:h-auto max-md:border-r-0 max-md:border-b">
        <HStack gap={3} vAlign="center" className="px-2 max-md:px-0">
          <strong className="grid size-10 place-items-center rounded-xl bg-accent-bg font-bold text-on-accent">O</strong>
          <VStack gap={0}><Text weight="bold">OpsDesk</Text><Text type="supporting" color="secondary">OPERATIONS</Text></VStack>
        </HStack>
        <Text type="supporting" color="secondary" className="px-2 tracking-widest max-md:hidden">WORKSPACE</Text>
        <nav aria-label="Main navigation" className="flex flex-col gap-1 max-md:flex-row max-md:overflow-x-auto">
          {navItems.map(({ label, icon: Icon, active, count }) => (
              <button key={label} className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-left text-sm ${active ? 'bg-muted font-semibold text-primary' : 'text-secondary hover:bg-muted'} max-md:whitespace-nowrap`} type="button">
              <Icon className="size-5 shrink-0" /><strong className="font-medium">{label}</strong>{count && <small className="rounded-full bg-muted px-2 py-0.5 text-xs">{count}</small>}
            </button>
          ))}
        </nav>
        <section className="mt-auto flex flex-col gap-4 max-md:hidden">
          <Card padding={4} className="bg-muted">
            <VStack gap={2}><Text weight="bold">Need a hand?</Text><Text type="supporting" color="secondary">Visit the team help center for quick answers.</Text><Button label="Open help center" variant="secondary" size="sm" width="100%" /></VStack>
          </Card>
          <button className="flex items-center gap-3 rounded-lg p-2 text-left hover:bg-muted" type="button" onClick={() => router.push('/auth')}>
            <strong className="grid size-9 place-items-center rounded-full bg-accent-bg text-on-accent">{firstName.slice(0, 1).toUpperCase()}M</strong>
            <strong className="flex flex-1 flex-col text-sm"><strong>{firstName} Morgan</strong><small className="font-normal text-secondary">Operations manager</small></strong>
            <small className="text-xl text-secondary">···</small>
          </button>
        </section>
      </aside>

      <section className="min-w-0">
        <header className="flex min-h-16 items-center justify-between border-b border-border bg-surface px-8 max-sm:px-4">
          <HStack gap={2} vAlign="center" className="text-sm"><Text color="secondary">Workspace</Text><ChevronRightIcon className="size-4 text-secondary" /><Text>Overview</Text></HStack>
          <HStack gap={4} vAlign="center">
            <label className="flex w-64 items-center gap-2 rounded-lg border border-border-control bg-surface px-3 py-2 text-secondary max-sm:w-40"><MagnifyingGlassIcon className="size-4 shrink-0" /><input className="min-w-0 flex-1 bg-transparent text-sm text-primary outline-none" aria-label="Search tickets" placeholder="Search anything..." /><kbd className="text-xs">⌘ K</kbd></label>
            <button className="relative grid size-9 place-items-center rounded-full hover:bg-muted" aria-label="Notifications" type="button"><BellIcon className="size-5 text-secondary" /><i className="absolute right-2 top-2 size-1.5 rounded-full bg-error" /></button>
            <strong className="grid size-9 place-items-center rounded-full bg-accent-bg text-on-accent">{firstName.slice(0, 1).toUpperCase()}M</strong>
          </HStack>
        </header>

        <VStack gap={6} className="mx-auto max-w-screen-2xl p-8 max-sm:p-4">
          <HStack hAlign="between" vAlign="center" className="max-md:flex-col max-md:items-start max-md:gap-4">
            <VStack gap={1}><Text type="supporting" color="secondary">MONDAY, OCTOBER 21, 2024</Text><Heading level={1}>Good morning, {firstName} <strong className="text-accent">✦</strong></Heading><Text color="secondary">Here&apos;s what&apos;s happening across your operations today.</Text></VStack>
            <Button label="Create ticket" icon={<PlusIcon className="size-5" />} onClick={() => {}} />
          </HStack>

          <Grid columns={{ minWidth: 220, repeat: 'fit' }} gap={4}>
            <Metric title="Open tickets" value="24" delta="4.2%" detail="vs. last week" icon={<Squares2X2Icon />} tone="blue" />
            <Metric title="Awaiting triage" value="6" delta="2 need attention" detail="Oldest is 2h 14m" icon={<ClockIcon />} tone="amber" />
            <Metric title="SLA at risk" value="3" delta="Review soon" detail="Across 2 teams" icon={<ChartBarIcon />} tone="rose" />
            <Metric title="Resolved this week" value="38" delta="↑ 12.8%" detail="vs. last week" icon={<CheckCircleIcon />} tone="green" />
          </Grid>

          <Grid columns={{ minWidth: 320, max: 3, repeat: 'fit' }} gap={4}>
            <Card>
              <VStack gap={4}>
                <HStack hAlign="between" vAlign="center"><VStack gap={1}><Heading level={3}>Needs your attention</Heading><Text type="supporting" color="secondary">Tickets to review and route</Text></VStack><Button label="View queue" variant="secondary" size="sm" /></HStack>
                <VStack gap={0} className="border-t border-border">
                  <Attention icon={<ClockIcon />} title="6 tickets awaiting triage" detail="Review and assign an owner" color="amber" />
                  <Attention icon={<BellIcon />} title="3 tickets nearing SLA" detail="Due within the next 2 hours" color="rose" />
                  <Attention icon={<ComputerDesktopIcon />} title="2 unassigned in IT Support" detail="Team workload is below capacity" color="blue" />
                </VStack>
              </VStack>
            </Card>
            <Card>
              <VStack gap={4}>
                <HStack hAlign="between" vAlign="center"><VStack gap={1}><Heading level={3}>Team workload</Heading><Text type="supporting" color="secondary">Open tickets by team</Text></VStack><Button label="More options" variant="ghost" size="sm" /></HStack>
                <VStack gap={4}>
                  <Workload name="IT Support" value={12} total={18} color="blue" />
                  <Workload name="Facilities" value={8} total={14} color="purple" />
                  <Workload name="Finance" value={4} total={12} color="green" />
                </VStack>
                <Text type="supporting" color="secondary">34 tickets across 5 teams</Text>
              </VStack>
            </Card>
          </Grid>

          <Card>
            <VStack gap={4}>
              <HStack hAlign="between" vAlign="center"><VStack gap={1}><Heading level={3}>Recent tickets</Heading><Text type="supporting" color="secondary">The latest activity from across your workspace</Text></VStack><Button label="All tickets" variant="secondary" size="sm" /></HStack>
              <Table<TicketRow> data={tickets} columns={ticketColumns} idKey="id" density="compact" dividers="rows" hasHover textOverflow="truncate" />
              <Text type="supporting" color="secondary">Showing 4 of 24 open tickets</Text>
            </VStack>
          </Card>
          <Text type="supporting" color="secondary">Sample data for prototype · Authentication, ticket actions, and metrics are not connected to a backend.</Text>
        </VStack>
      </section>
    </main>
  );
}

function Metric({ title, value, delta, detail, icon, tone }: { title: string; value: string; delta: string; detail: string; icon: ReactNode; tone: string }) {
  const toneClass = tone === 'amber' ? 'bg-warning-muted text-warning' : tone === 'green' ? 'bg-success-muted text-success' : tone === 'rose' ? 'bg-error-muted text-error' : 'bg-info-muted text-info';
  return <Card><VStack gap={4}><HStack hAlign="between" vAlign="center"><Text color="secondary">{title}</Text><strong className={`grid size-10 place-items-center rounded-lg ${toneClass}`}>{icon}</strong></HStack><HStack gap={3} vAlign="center"><Heading level={2}>{value}</Heading><Text type="supporting" color="secondary">{delta}</Text></HStack><Text type="supporting" color="secondary">{detail}</Text></VStack></Card>;
}

function Attention({ icon, title, detail, color }: { icon: ReactNode; title: string; detail: string; color: string }) {
  const toneClass = color === 'amber' ? 'bg-warning-muted text-warning' : color === 'rose' ? 'bg-error-muted text-error' : 'bg-info-muted text-info';
  return <HStack gap={3} vAlign="center" className="min-h-16 border-b border-border py-2"><strong className={`grid size-9 shrink-0 place-items-center rounded-lg ${toneClass}`}>{icon}</strong><VStack gap={0} className="flex-1"><Text weight="bold">{title}</Text><Text type="supporting" color="secondary">{detail}</Text></VStack><ChevronRightIcon className="size-4 shrink-0 text-secondary" /></HStack>;
}

function Workload({ name, value, total, color }: { name: string; value: number; total: number; color: string }) {
  const widthClass = value === 12 ? 'w-2/3' : value === 8 ? 'w-1/2' : 'w-1/3';
  const colorClass = color === 'purple' ? 'bg-accent-bg' : color === 'green' ? 'bg-success' : 'bg-info';
  return <VStack gap={2}><HStack hAlign="between"><Text>{name}</Text><Text type="supporting" color="secondary">{value} / {total}</Text></HStack><strong className="block h-2 overflow-hidden rounded-full bg-muted"><strong className={`block h-full rounded-full ${widthClass} ${colorClass}`} /></strong></VStack>;
}
