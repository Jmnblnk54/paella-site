import React from "react";
import { Box, Flex, Heading, Text, Image } from "@chakra-ui/react";

const InfoSection = () => {
  return (
    <Flex
      direction={{ base: "column", md: "row" }} // Stack on mobile, side by side on larger screens
      align="center"
      justify="center"
      p={8}
      bg="brand.yellow"
      gap={8}
    >
      {/* 📸 Image Placeholder */}
      <Box flex="1" minW="300px">
        <Image
          src="/path-to-your-image.jpg" // Replace with actual image path later
          alt="Paella Dish"
          borderRadius="md"
          objectFit="cover"
          w="100%"
          h={{ base: "200px", md: "100%" }}
        />
      </Box>

      {/* ✍️ Text Content */}
      <Box flex="1" textAlign={{ base: "center", md: "left" }}>
        <Heading size="xl" mb={4} color="brand.red">
          An Unforgettable Paella Experience with Chef Joshua
        </Heading>
        <Text fontSize="lg" color="brand.deepOrange" mb={4}>
          Paella is quickly becoming a culinary sensation across the Tampa Bay
          area—and now, <strong>Rice and Spice Paella</strong> brings the
          ultimate live-cooked paella experience right to your event. Whether
          you're planning an intimate gathering or a large celebration, Chef
          Joshua delivers more than just exceptional catering—he creates a full,
          immersive experience that your guests will never forget.
        </Text>
        <Text fontSize="lg" color="brand.deepOrange" mb={4}>
          At <strong>Rice and Spice Paella</strong>, we blend traditional
          flavors with a modern flair, offering a feast for both the eyes and
          the palate. Watch as Chef Joshua crafts each dish live, turning the
          art of paella-making into a spectacular show. The rich aromas of
          saffron, the perfectly cooked rice, and your choice of fresh seafood
          or tender meats come together for a flavor-packed masterpiece.
        </Text>
        <Text fontSize="lg" color="brand.deepOrange">
          If you're searching for something unique, interactive, and undeniably
          delicious for your next event, let{" "}
          <strong>Rice and Spice Paella</strong> bring the magic of Spain to the
          heart of Tampa Bay.
        </Text>
      </Box>
    </Flex>
  );
};

export default InfoSection;
