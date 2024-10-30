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
      {/* <Image src="/405-method-not-allowed.png" alt="405 Method Not Allowed" mb="4" width="200px" /> */}
      <Heading as="h2" size="lg" mb="2">
        Method Not Allowed
      </Heading>
      <Text>
        This error indicates that the server knows the request method but the target resource doesn't support it.
      </Text>
    </Flex>
  );
}