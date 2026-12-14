import { SolidCta } from "@/components/site/solid-cta";
import { Box, Center, HStack, Text, VStack } from "@chakra-ui/react";

import { ErrorBoundaryFallbackProps } from "@suspensive/react";
import React from "react";
import { useNavigate } from "react-router";

export const ErrorComponent: React.FC<ErrorBoundaryFallbackProps> = ({
  error,
}) => {
  const navigate = useNavigate();

  return (
    <Center w="100%" minH="100vh">
      <VStack
        alignItems="flex-start"
        gap={12}
        w="100%"
        maxW="1100px"
        mx="130px"
      >
        <VStack alignItems="flex-start" gap={4}>
          <Text fontSize="5xl" color="ink.body">
            Something went wrong
          </Text>
          <Text fontSize="md" color="slate.50">
            If you need help contact support.
          </Text>
          <Box
            borderWidth="1px"
            padding="8px"
            borderRadius="6px"
            borderColor="purple.200"
            bg="purple.25"
            color="purple.900"
            textAlign="left"
          >
            <Text textStyle="overline" color="purple.500" cursor="pointer">
              Error Details
            </Text>
            <Text whiteSpace="pre-wrap" textStyle="small">
              {error.message}
            </Text>
          </Box>
        </VStack>
        <HStack>
          <SolidCta
            size="compact"
            arrow={false}
            tone="secondary"
            onClick={() => navigate(-1)}
          >
            Go back
          </SolidCta>
        </HStack>
      </VStack>
    </Center>
  );
};
