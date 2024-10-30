import { Template } from '@/template';
import { Flex, Heading, Image, Text } from '@chakra-ui/react';

export default function NotFoundPage() {
  return (
    <Flex
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
      textAlign="center"
    >
      <Image src="/404-not-found.png" alt="404 Not Found" mb="4" width="200px" />
      <Heading as="h2" size="lg" mb="2">
        Page Not Found
      </Heading>
      <Text>
        We're sorry, but the page you are looking for might have been moved, deleted, or doesn't exist.
      </Text>
    </Flex>
  );
}
