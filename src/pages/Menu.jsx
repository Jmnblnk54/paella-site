import React, { useState } from "react";
import { Box, Heading, SimpleGrid } from "@chakra-ui/react";
import MenuItemCard from "../components/MenuItemCard";
import { useDisclosure } from "@chakra-ui/react";
import ContactOrderModal from "../components/ContactModal";
import { Button } from "@chakra-ui/react";
import SuccessModal from "../components/SuccessModal";

const Menu = () => {
  const {
    isOpen: isOrderOpen,
    onOpen: onOrderOpen,
    onClose: onOrderClose,
  } = useDisclosure();
  const {
    isOpen: isSuccessOpen,
    onOpen: onSuccessOpen,
    onClose: onSuccessClose,
  } = useDisclosure();

  const handleSuccessModal = () => {
    setSuccessModalOpen(true);
  };

  const menuItems = [
    {
      title: "Classic Valencian Paella",
      description: "Chicken, rabbit, and green beans.",
    },
    { title: "Seafood Paella", description: "Shrimp, mussels, and squid." },
    {
      title: "Vegetarian Paella",
      description: "A medley of fresh vegetables.",
    },
    {
      title: "Chorizo Paella",
      description: "Spanish chorizo with peppers and onions.",
    },
  ];

  return (
    <Box p={8}>
      <Heading textAlign="center">Our Menu</Heading>
      <SimpleGrid columns={[1, 2, 3]} spacing={6} mt={6}>
        {menuItems.map((item, index) => (
          <MenuItemCard
            onOpen={onOrderOpen}
            key={index}
            title={item.title}
            description={item.description}
          />
        ))}
        {/* <Button onClick={onOpen} colorScheme="yellow">
          Order This Paella
        </Button> */}
      </SimpleGrid>
      {isOrderOpen && <ContactOrderModal {...{ isOrderOpen, onOrderClose }} />}
      {isSuccessOpen && <SuccessModal {...{ isSuccessOpen, onSuccessClose }} />}
    </Box>
  );
};

export default Menu;
