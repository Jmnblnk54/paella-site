import React from "react";
import { Box, Flex, Heading, Text, Image } from "@chakra-ui/react";

const WhatIsPaella = () => {
  return (
    <Flex
      direction={{ base: "column", md: "row-reverse" }} // Reverse image position for variety
      align="center"
      justify="center"
      p={8}
      bg="brand.orange"
      gap={8}
    >
      {/* 📸 Image Placeholder */}
      <Box flex="1" minW="300px">
        <Image
          src="/path-to-your-image.jpg" // Replace with actual image path later
          alt="What is Paella?"
          borderRadius="md"
          objectFit="cover"
          w="100%"
          h={{ base: "200px", md: "100%" }}
        />
      </Box>

      {/* ✍️ Text Content needs to be rewritten to make it mo betta*/}
      <Box flex="1" textAlign={{ base: "center", md: "left" }}>
        <Heading size="xl" mb={4} color="brand.red">
          What is Paella?
        </Heading>
        <Text fontSize="lg" color="brand.deepOrange" mb={4}>
          Chef Joshua, the heart behind <strong>Rice and Spice Paella</strong>,
          calls paella a<em> “celebration in every pan.”</em> This traditional
          Spanish rice dish, with origins dating back to the 1500s, was crafted
          to bring people together, creating unforgettable moments around a
          shared meal.
        </Text>
        <Text fontSize="lg" color="brand.deepOrange" mb={4}>
          Cooked in a shallow pan without a lid, paella achieves its perfect
          texture by allowing moisture to evaporate naturally. While the classic
          recipe includes chicken, sausage, beans, rice, and saffron, modern
          variations introduce seafood combinations and mouthwatering vegan
          options.
        </Text>
        <Text fontSize="lg" color="brand.deepOrange">
          From a hearty <strong>Mixta Paella</strong> to a traditional{" "}
          <strong>Valencian Paella</strong> or a flavorful{" "}
          <strong>Paella de Marisco</strong>, every dish from{" "}
          <strong>Rice and Spice Paella</strong> is prepared with passion. Each
          bite delivers vibrant flavors, delightful textures, and captivating
          aromas—an experience your guests will never forget.
        </Text>
      </Box>
    </Flex>
  );
};

export default WhatIsPaella;
