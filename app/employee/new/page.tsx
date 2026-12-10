'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Selector } from '@astryxdesign/core/Selector';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';
import { HStack, VStack } from '@astryxdesign/core/Layout';
import { Heading, Text } from '@astryxdesign/core/Text';
import { ArrowLeftIcon, LockClosedIcon } from '@heroicons/react/24/outline';
import { formatTicketDate, saveTicket, type EmployeeTicket } from '@/src/lib/employee-tickets';

const categories = ['IT Support', 'Facilities', 'Human Resources', 'Finance', 'Operations', 'Other'];
const impacts = ['Just me', 'A few people', 'A whole team or business process'];
const urgencies = ['Can wait', 'Work is slowed down', 'Work is blocked'];

export default function NewEmployeeTicketPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('IT Support');
  const [impact, setImpact] = useState('Just me');
  const [urgency, setUrgency] = useState('Can wait');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  function submitTicket() {
    if (!title.trim() || !description.trim()) {
      setError('Add a short title and describe what happened before submitting.');
      return;
    }
    const ticket: EmployeeTicket = {
      id: `OPS-${Math.floor(1045 + Math.random() * 900)}`,
      title: title.trim(), description: description.trim(), category, impact, urgency, location: location.trim(), status: 'Submitted', createdAt: formatTicketDate(new Date()), comments: [],
    };
    saveTicket(ticket);
    router.push(`/employee/tickets/${ticket.id}?submitted=1`);
  }

  return (
    <main className="min-h-screen bg-body text-primary">
      <header className="border-b border-border bg-surface"><HStack hAlign="between" vAlign="center" className="mx-auto max-w-6xl px-6 py-4 max-sm:px-4"><Link href="/employee" className="flex items-center gap-2 text-sm text-secondary"><ArrowLeftIcon className="size-4" /> Back to your workspace</Link><Text type="supporting" color="secondary">NEW REQUEST</Text></HStack></header>
      <VStack gap={6} className="mx-auto max-w-3xl px-6 py-10 max-sm:px-4 max-sm:py-6">
        <VStack gap={2}><Text type="supporting" color="secondary">TELL US WHAT YOU NEED</Text>
          <Heading level={1}>Create a ticket</Heading><Text color="secondary">Share a few details so the right team can pick this up and help.</Text>
        </VStack>
        <Card>
          <VStack gap={5}>
            <TextInput label="What do you need help with?" placeholder="For example, I can’t connect to the office Wi-Fi" value={title} onChange={setTitle} isRequired />
            <TextArea label="Tell us more" description="What happened, where did it happen, and what were you trying to do?" placeholder="Include any details that could help us resolve this faster." value={description} onChange={setDescription} isRequired rows={5} maxLength={2000} />
            <Selector label="Category" options={categories} value={category} onChange={(value) => setCategory(value || categories[0])} />
            <VStack gap={4} className="border-t border-border pt-5">
              <Heading level={3}>Help us understand the impact</Heading>
              <Selector label="Who is affected?" options={impacts} value={impact} onChange={(value) => setImpact(value || impacts[0])} />
              <Selector label="How urgent is it?" description="We use this to recommend a response priority." options={urgencies} value={urgency} onChange={(value) => setUrgency(value || urgencies[0])} />
              <TextInput label="Location" placeholder="Building, floor, room, or desk" value={location} onChange={setLocation} isOptional />
            </VStack>
            <HStack gap={2} vAlign="center" className="rounded-lg bg-muted p-3"><LockClosedIcon className="size-5 shrink-0 text-secondary" /><Text type="supporting" color="secondary">Only share information needed to resolve your request. Attachments are not enabled in this demo.</Text></HStack>
            {error && <Text type="supporting" className="text-error" role="alert">{error}</Text>}
            <HStack hAlign="between" vAlign="center" className="border-t border-border pt-5 max-sm:flex-col-reverse max-sm:items-stretch"><Button label="Cancel" variant="secondary" href="/employee" /><Button label="Submit ticket" onClick={submitTicket} /></HStack>
          </VStack>
        </Card>
        <Text type="supporting" color="secondary">Submitting creates a demo ticket in this browser. No real support team is notified.</Text>
      </VStack>
    </main>
  );
}
