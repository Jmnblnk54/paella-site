import React from "react";
import { Link } from "react-router-dom";
import { Box, Flex, Heading, Spacer, Button } from "@chakra-ui/react";
import ContactModal from "./ContactModal";

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Box p={4} bg="yellow.500">
      <Flex alignItems="center">
        <Heading size="md">Rice and Spice Paella</Heading>
        {/* add logo */}
        <Spacer />
        <Button as={Link} to="/" variant="ghost">
          Home
        </Button>
        <Button as={Link} to="/menu" variant="ghost">
          Menu
        </Button>
        <Button onClick={() => setIsOpen(true)} colorScheme="teal">
          Contact
        </Button>
      </Flex>
      <ContactModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </Box>
  );
};

export default Navbar;
