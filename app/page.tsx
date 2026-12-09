"use client";

import { Button } from "@astryxdesign/core/Button";
import { VStack } from "@astryxdesign/core/Layout";
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading'
import ClassicGalleryTemplate from "@/src/components/gallery";
// import DrawerHeaderWithCloseButton from "@/src/component/sidedrawer";

export default function Home() {
  return (
    <VStack gap={4} padding={6}>
      {/* <Heading level={1}>Astryx is Ready!</Heading>
      <Text>Your Next.js project is now connected to the design system.</Text>
      <Button label="Click Me" onClick={() => alert("Working!")} /> */}
      {/* <DrawerHeaderWithCloseButton /> */}
      <ClassicGalleryTemplate />
    </VStack>
  );
}
