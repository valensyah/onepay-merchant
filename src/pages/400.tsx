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
      {/* <Image src="/400-bad-request.png" alt="400 Bad Request" mb="4" width="200px" /> */}
      <Heading as="h2" size="lg" mb="2">
        Bad Request
      </Heading>
      <Text>
        This error indicates a problem with a client's request to a web server. This error occurs when the server is unable to process a request due to invalid syntax or corrupted data.
      </Text>
    </Flex>
  );
}