import React from "react";
import { Box, Heading, Text, Button, Image } from "@chakra-ui/react";

const MenuItemCard = ({ onOpen, title, description, imageUrl }) => {
  return (
    <Box p={4} borderWidth="1px" borderRadius="lg" overflow="hidden">
      <Image
        src={imageUrl}
        alt={title}
        objectFit="cover"
        width="100%"
        height="200px"
        borderRadius="md"
        loading="lazy"
        mb={4}
      />
      <Heading size="md">{title}</Heading>
      <Text mt={2}>{description}</Text>
      <Button onClick={onOpen} mt={4} colorScheme="yellow">
        Order Now
      </Button>
    </Box>
  );
};

export default MenuItemCard;
