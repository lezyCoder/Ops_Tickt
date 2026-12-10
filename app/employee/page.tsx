'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Button } from '@astryxdesign/core/Button';
import { Badge } from '@astryxdesign/core/Badge';
import { Card } from '@astryxdesign/core/Card';
import { Grid } from '@astryxdesign/core/Grid';
import { HStack, VStack } from '@astryxdesign/core/Layout';
import { Heading, Text } from '@astryxdesign/core/Text';
import { ArrowRightIcon, BellIcon, ClipboardDocumentListIcon, PlusIcon, LifebuoyIcon } from '@heroicons/react/24/outline';
import { readTickets, starterTickets, subscribeToTickets } from '@/src/lib/employee-tickets';

export default function EmployeeHomePage() {
  const tickets = useSyncExternalStore(subscribeToTickets, readTickets, () => starterTickets);

  const openCount = tickets.filter((ticket) => ticket.status !== 'Resolved').length;
  const waitingCount = tickets.filter((ticket) => ticket.status === 'Waiting for you').length;

  return (
    <main className="min-h-screen bg-body text-primary">
      <header className="border-b border-border bg-surface">
        <HStack hAlign="between" vAlign="center" className="mx-auto max-w-7xl px-6 py-4 max-sm:px-4">
          <HStack gap={3} vAlign="center"><strong className="grid size-10 place-items-center rounded-xl bg-accent-bg text-on-accent">O</strong><VStack gap={0}><Text weight="bold">OpsDesk</Text><Text type="supporting" color="secondary">EMPLOYEE WORKSPACE</Text></VStack></HStack>
          <HStack gap={3} vAlign="center"><Link className="text-sm text-secondary hover:text-primary" href="/employee">Home</Link><Link className="text-sm text-secondary hover:text-primary" href="/employee#my-tickets">My tickets</Link><button className="grid size-9 place-items-center rounded-lg hover:bg-muted" aria-label="Notifications" type="button"><BellIcon className="size-5" /></button><strong className="grid size-9 place-items-center rounded-full bg-accent-bg text-on-accent">E</strong></HStack>
        </HStack>
      </header>

      <VStack gap={8} className="mx-auto max-w-7xl px-6 py-10 max-sm:px-4 max-sm:py-6">
        <HStack hAlign="between" vAlign="center" className="max-sm:flex-col max-sm:items-start max-sm:gap-5">
          <VStack gap={2}><Text type="supporting" color="secondary">YOUR WORKPLACE, MADE EASIER</Text>
            <Heading level={1}>How can we help?</Heading>
            <Text color="secondary">Create a request or follow progress on the ones you have already sent.</Text>
          </VStack>
          <Button label="Create a ticket" icon={<PlusIcon className="size-5" />} href="/employee/new" />
        </HStack>

        <Grid columns={{ minWidth: 240, repeat: 'fit' }} gap={4}>
          <Card>
            <HStack gap={4} vAlign="center"><strong className="grid size-11 place-items-center rounded-xl bg-info-muted text-info">
              <ClipboardDocumentListIcon className="size-6" />
            </strong>
              <VStack gap={0}>
                <Text type="supporting" color="secondary">Open requests</Text>
                <Heading level={2}>{openCount}</Heading>
              </VStack>
            </HStack>
          </Card>
          <Card>
            <HStack gap={4} vAlign="center">
              <strong className="grid size-11 place-items-center rounded-xl bg-warning-muted text-warning">
                <BellIcon className="size-6" />
              </strong>
              <VStack gap={0}>
                <Text type="supporting" color="secondary">Waiting for your reply</Text>
                <Heading level={2}>{waitingCount}</Heading>
              </VStack>
            </HStack>
          </Card>
          <Card>
            <HStack hAlign="between" vAlign="center"><VStack gap={2}>
              <Text weight="bold">Need a quick answer?</Text>
              <Text type="supporting" color="secondary">Browse common workplace help topics.</Text>
            </VStack><LifebuoyIcon className="size-7 text-accent" />
            </HStack>
          </Card>
        </Grid>

        <VStack gap={4} id="my-tickets">
          <HStack hAlign="between" vAlign="center"><VStack gap={1}>
            <Heading level={2}>Your recent tickets</Heading>
            <Text color="secondary">Updates and next steps for your requests.</Text>
          </VStack>
            <Link className="text-sm font-semibold text-accent" href="/employee/new">New request</Link>
          </HStack>
          {tickets.length === 0 ? <Card><VStack gap={3} className="items-center py-8 text-center">
            <ClipboardDocumentListIcon className="size-10 text-secondary" />
            <Heading level={3}>No tickets yet</Heading>
            <Text color="secondary">When you send a request, you can follow its progress here.</Text>
            <Button label="Create your first ticket" href="/employee/new" /></VStack>
          </Card> : <VStack gap={0} className="divide-y divide-border rounded-xl border border-border bg-surface">
            {tickets.map((ticket) => <Link key={ticket.id} href={`/employee/tickets/${ticket.id}`} className="block rounded-xl p-5 hover:bg-muted max-sm:p-4">
              <HStack hAlign="between" vAlign="center" className="gap-4">
                <VStack gap={1} className="min-w-0"><HStack gap={2} vAlign="center">
                  <Text weight="bold" className="truncate">{ticket.title}</Text>
                  <Text type="supporting" color="secondary">{ticket.id}</Text>
                </HStack><Text type="supporting" color="secondary">{ticket.category} · {ticket.createdAt}</Text>
                  <Text type="supporting" color="secondary" className="line-clamp-1">{ticket.description}</Text>
                </VStack><HStack gap={3} vAlign="center">
                  <Badge label={ticket.status} variant={ticket.status === 'Resolved' ? 'success' : ticket.status === 'Waiting for you' ? 'warning' : 'info'} />
                  <ArrowRightIcon className="size-4 shrink-0 text-secondary" />
                </HStack></HStack>
            </Link>)}
          </VStack>}
        </VStack>
        <Text type="supporting" color="secondary">Demo workspace · tickets are saved in this browser only.</Text>
      </VStack>
    </main>
  );
}
