import React from "react";
import { Link } from "react-router-dom";
import { Box, Heading, Text, Button } from "@chakra-ui/react";

export default function Home() {
  return (
    <Box maxW="800px" mx="auto" py={12} textAlign="center">
      <Heading fontFamily={"Baloo Bhai 2"}>Portfolio Builder</Heading>

      <Text m={4}>Create and share your developer portfolio in minutes.</Text>
      <Button
        colorScheme="teal"
        onClick={() => (window.location.href = "/auth")}
      >
        Get Started
      </Button>
    </Box>
  );
}
