import React from "react";
import { Box, Heading, Text, Button } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import InfoSection from "../components/InfoSection";
import WhatIsPaella from "../components/WhatIsPaella";

const Home = () => {
  return (
    <Box p={8} textAlign="center">
      <Heading>Welcome to Paella Catering</Heading>
      <Text mt={4}>Authentic, live-cooked paella for your special events.</Text>
      <Button as={Link} to="/menu" mt={6} colorScheme="yellow">
        Explore Menu
      </Button>
      <WhatIsPaella />
      <InfoSection />
    </Box>
  );
};

export default Home;
