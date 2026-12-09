'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Center } from '@astryxdesign/core/Center';
import { Grid } from '@astryxdesign/core/Grid';
import { HStack, VStack } from '@astryxdesign/core/Layout';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Heading, Text } from '@astryxdesign/core/Text';
import { CheckCircleIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function signIn() {
    if (!email.trim() || !password) {
      setMessage('Enter your work email and password to continue.');
      return;
    }
    sessionStorage.setItem('opsdesk-demo-user', email.trim());
    router.push('/employee');
  }

  return (
    <Center axis="both" padding={6} className="min-h-screen bg-body px-6 py-8 text-primary">
      <Card padding={0} width="100%" className="max-w-5xl overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
        <Grid columns={{ minWidth: 280, repeat: 'fit' }} gap={8} className="p-8 max-sm:p-4">
          <VStack gap={8} className="justify-between p-4">
            <HStack gap={3} vAlign="center">
              <Center axis="both" className="size-10 rounded-lg bg-accent-bg font-bold text-on-accent">O</Center>
              <VStack gap={0}>
                <Text weight="bold">OpsDesk</Text>
                <Text type="supporting" color="secondary">WORKPLACE OPERATIONS</Text>
              </VStack>
            </HStack>

            <VStack gap={6}>
              <VStack gap={2}>
                <Text type="supporting" color="secondary">EMPLOYEE WORKSPACE</Text>
                <Heading level={1}>Welcome back</Heading>
                <Text color="secondary">Sign in to manage requests and keep work moving.</Text>
              </VStack>
              <VStack gap={4}>
                <TextInput label="Work email" type="email" placeholder="you@company.com" value={email} onChange={setEmail} size="lg" />
                <TextInput label="Password" type="password" placeholder="Enter your password" value={password} onChange={setPassword} size="lg" />
                {message && <Text type="supporting" className="text-error" role="alert">{message}</Text>}
                <Button label="Sign in" size="lg" width="100%" onClick={signIn} />
                <Button label="Continue with company SSO" variant="secondary" size="lg" width="100%" onClick={signIn} />
              </VStack>
              <HStack gap={2} vAlign="center">
                <ShieldCheckIcon className="size-5 shrink-0 text-secondary" />
                <Text type="supporting" color="secondary">Your workspace is protected by your organization.</Text>
              </HStack>
            </VStack>
            <Text type="supporting" color="secondary">Demo prototype · use any email and password</Text>
          </VStack>
          <VStack gap={8} className="justify-center rounded-lg bg-muted p-8 max-sm:p-5">
            <Text type="supporting" className="tracking-widest text-secondary">ONE PLACE FOR EVERY REQUEST</Text>
            <VStack gap={3}>
              <Heading level={2}>Make every issue easier to resolve.</Heading>
              <Text color="secondary">Know who owns the next step, what is changing, and when to expect an update.</Text>
            </VStack>
            <VStack gap={4}>
              <HStack gap={3} vAlign="center"><CheckCircleIcon className="size-5 shrink-0 text-success" /><Text>Clear ownership from day one</Text></HStack>
              <HStack gap={3} vAlign="center"><CheckCircleIcon className="size-5 shrink-0 text-success" /><Text>Updates in one reliable timeline</Text></HStack>
              <HStack gap={3} vAlign="center"><CheckCircleIcon className="size-5 shrink-0 text-success" /><Text>Less chasing. More progress.</Text></HStack>
            </VStack>
            <Text type="supporting" className="mt-auto tracking-widest text-secondary">OPERATIONS, WITHOUT THE BACK AND FORTH.</Text>
          </VStack>
        </Grid>
      </Card>
    </Center>
  );
}
