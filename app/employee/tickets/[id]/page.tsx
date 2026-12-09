'use client';

import { Suspense, useState, useSyncExternalStore } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { TextArea } from '@astryxdesign/core/TextArea';
import { HStack, VStack } from '@astryxdesign/core/Layout';
import { Heading, Text } from '@astryxdesign/core/Text';
import { ArrowLeftIcon, CheckCircleIcon, ChatBubbleLeftRightIcon, ClockIcon } from '@heroicons/react/24/outline';
import { formatTicketDate, readTickets, saveTicket, starterTickets, subscribeToTickets, type EmployeeTicket } from '@/src/lib/employee-tickets';

export default function EmployeeTicketDetailPage() {
  return <Suspense fallback={<main className="min-h-screen bg-body p-8"><Text color="secondary">Loading ticket…</Text></main>}><EmployeeTicketDetail /></Suspense>;
}

function EmployeeTicketDetail() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const ticket = useSyncExternalStore(subscribeToTickets, () => readTickets().find((item) => item.id === params.id) || null, () => starterTickets.find((item) => item.id === params.id) || null);
  const [comment, setComment] = useState('');
  const [notice, setNotice] = useState('');
  const displayNotice = notice || (searchParams.get('submitted') === '1' ? 'Your ticket was submitted. You can follow updates here.' : '');

  function updateTicket(updates: Partial<EmployeeTicket>, message: string) {
    if (!ticket) return;
    const updated = { ...ticket, ...updates };
    saveTicket(updated);
    setNotice(message);
  }

  function addComment() {
    if (!ticket || !comment.trim()) return;
    updateTicket({ comments: [...ticket.comments, { author: 'You', body: comment.trim(), createdAt: formatTicketDate(new Date()) }], status: ticket.status === 'Waiting for you' ? 'In progress' : ticket.status }, 'Your reply was added to the ticket.');
    setComment('');
  }

  if (!ticket) return <main className="min-h-screen bg-body p-8"><VStack gap={4} className="mx-auto max-w-2xl"><Heading level={1}>Ticket not found</Heading><Text color="secondary">This request may have been cleared from this browser.</Text><Button label="Back to your tickets" href="/employee" /></VStack></main>;

  const resolved = ticket.status === 'Resolved';
  return (
    <main className="min-h-screen bg-body text-primary">
      <header className="border-b border-border bg-surface"><HStack hAlign="between" vAlign="center" className="mx-auto max-w-6xl px-6 py-4 max-sm:px-4"><Link href="/employee" className="flex items-center gap-2 text-sm text-secondary"><ArrowLeftIcon className="size-4" /> My tickets</Link><Text type="supporting" color="secondary">{ticket.id}</Text></HStack></header>
      <VStack gap={6} className="mx-auto max-w-6xl px-6 py-8 max-sm:px-4 max-sm:py-5">
        {displayNotice && <Card className="border-success bg-success-muted"><HStack gap={3} vAlign="center"><CheckCircleIcon className="size-5 shrink-0 text-success" /><Text>{displayNotice}</Text></HStack></Card>}
        <HStack hAlign="between" vAlign="center" className="max-sm:flex-col max-sm:items-start max-sm:gap-4"><VStack gap={2}><HStack gap={3} vAlign="center"><Badge label={ticket.status} variant={resolved ? 'success' : ticket.status === 'Waiting for you' ? 'warning' : 'info'} /><Text type="supporting" color="secondary">{ticket.id}</Text></HStack><Heading level={1}>{ticket.title}</Heading><Text color="secondary">Submitted {ticket.createdAt} · {ticket.category}</Text></VStack><VStack gap={2} className="items-start sm:items-end"><Text type="supporting" color="secondary">Suggested priority</Text><Badge label={ticket.urgency === 'Work is blocked' || ticket.impact.startsWith('A whole') ? 'High' : ticket.urgency === 'Can wait' && ticket.impact === 'Just me' ? 'Low' : 'Normal'} variant="warning" /></VStack></HStack>
        <section className="grid grid-cols-[minmax(0,1fr)_300px] gap-6 max-lg:grid-cols-1">
          <VStack gap={6}>
            <Card><VStack gap={4}><HStack gap={2} vAlign="center"><ChatBubbleLeftRightIcon className="size-5 text-accent" /><Heading level={2}>Conversation</Heading></HStack><VStack gap={0} className="divide-y divide-border border-y border-border">
              <VStack gap={2} className="py-4"><HStack hAlign="between"><Text weight="bold">You</Text><Text type="supporting" color="secondary">{ticket.createdAt}</Text></HStack><Text>{ticket.description}</Text>{ticket.location && <Text type="supporting" color="secondary">Location: {ticket.location}</Text>}</VStack>
              {ticket.comments.map((item, index) => <VStack gap={2} className="py-4" key={`${item.createdAt}-${index}`}><HStack hAlign="between"><Text weight="bold">{item.author}</Text><Text type="supporting" color="secondary">{item.createdAt}</Text></HStack><Text>{item.body}</Text></VStack>)}
              {ticket.comments.length === 0 && <Text color="secondary" className="py-4">A support teammate will post updates here.</Text>}
            </VStack><TextArea label="Add a reply" placeholder="Share more details or answer a question..." value={comment} onChange={setComment} rows={3} /><HStack hAlign="between" vAlign="center" className="max-sm:flex-col max-sm:items-stretch"><Text type="supporting" color="secondary">Replies are visible to your support team.</Text><Button label="Send reply" onClick={addComment} isDisabled={!comment.trim()} /></HStack></VStack></Card>
            {resolved && <Card className="bg-success-muted"><HStack gap={3} vAlign="center"><CheckCircleIcon className="size-6 text-success" /><VStack gap={1}><Text weight="bold">Marked as resolved</Text><Text type="supporting" color="secondary">If the issue is still happening, reopen this ticket and we’ll take another look.</Text></VStack></HStack></Card>}
          </VStack>
          <VStack gap={4}>
            <Card><VStack gap={4}><Heading level={3}>Request details</Heading><Detail label="Status" value={ticket.status} /><Detail label="Category" value={ticket.category} /><Detail label="Impact" value={ticket.impact} /><Detail label="Urgency" value={ticket.urgency} /><Detail label="Location" value={ticket.location || 'Not provided'} /></VStack></Card>
            <Card><VStack gap={3}><HStack gap={2} vAlign="center"><ClockIcon className="size-5 text-secondary" /><Heading level={3}>What happens next?</Heading></HStack><Text type="supporting" color="secondary">Your request is routed to the {ticket.category} team. New updates will appear in this conversation.</Text>
              {resolved ? <Button label="Reopen ticket" variant="secondary" width="100%" onClick={() => updateTicket({ status: 'In progress' }, 'Ticket reopened. Your support team can continue helping.')} /> : <Button label="Confirm resolved" variant="secondary" width="100%" onClick={() => updateTicket({ status: 'Resolved' }, 'Thanks for confirming. This ticket is now resolved.')} />}
            </VStack></Card>
          </VStack>
        </section>
        <Text type="supporting" color="secondary">Demo ticket · updates are stored in this browser only.</Text>
      </VStack>
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return <VStack gap={0} className="border-b border-border pb-3 last:border-0 last:pb-0"><Text type="supporting" color="secondary">{label}</Text><Text weight="bold">{value}</Text></VStack>;
}
