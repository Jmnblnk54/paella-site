import React from "react";
import { Box, Text } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box
      as="footer"
      p={4}
      bg="gray.700"
      color="white"
      textAlign="center"
      mt="auto" // ✅ This ensures the footer sticks to the bottom
    >
      <Text>
        &copy; {new Date().getFullYear()} Rice and Spice Paella and Blank
        Digital Design. All rights reserved.
      </Text>
    </Box>
  );
};

export default Footer;
