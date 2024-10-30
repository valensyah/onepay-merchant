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
      {/* <Image src="/500-server-error.png" alt="500 Server Error" mb="4" width="200px" /> */}
      <Heading as="h2" size="lg" mb="2">
        Server Error
      </Heading>
      <Text>
        This error indicates a general problem with a website's server. It means that the server has encountered an unexpected condition or configuration problem that prevents it from fulfilling the request made by the browser or client.
      </Text>
    </Flex>
  );
}