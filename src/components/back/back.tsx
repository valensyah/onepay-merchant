import { Flex, Image, Link, Text } from "@chakra-ui/react";
import { ArrowBackIcon } from "@chakra-ui/icons";
import { useRouter } from "next/router";

interface BackProps {
    href?: string
}

export function Back(props: BackProps) {
    const router = useRouter();

    const handleBack = () => {
        // Check if the previous route is available in router's history
        if (router.asPath !== router.route) {
            router.back();
        } else {
            // If no previous route in the history, navigate to the provided href
            router.push(props.href || '/');
        }
    };

    return (
        <Link onClick={handleBack}>
            <Flex align={'center'} gap={'8px'}>
                <ArrowBackIcon/>
                <Text
                    fontSize={'1.1em'}
                    fontWeight={700}
                >
                    Back
                </Text>
            </Flex>
        </Link>
    );
}


