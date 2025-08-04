// src/theme.js
import { extendTheme } from "@chakra-ui/react";

const customTheme = extendTheme({
  colors: {
    brand: {
      green: "#8ea604",
      yellow: "#f5bb00",
      orange: "#ec9f05",
      deepOrange: "#d76a03",
      red: "#bf3100",
    },
  },
  styles: {
    global: {
      body: {
        bg: "brand.yellow", // Sets background to yellow by default
        color: "black",
      },
    },
  },
  components: {
    Button: {
      variants: {
        solid: {
          bg: "brand.green",
          color: "white",
          _hover: {
            bg: "brand.deepOrange",
          },
        },
      },
    },
  },
});

export default customTheme;
