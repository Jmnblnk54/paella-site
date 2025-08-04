import React from "react";
import { Box, Flex } from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import { Routes, Route } from "react-router-dom";
import { ChakraProvider } from "@chakra-ui/react";
import customTheme from "./theme";

const App = () => {
  return (
    <ChakraProvider theme={customTheme}>
      <Flex direction="column" minH="100vh">
        {" "}
        <Navbar />
        <Box flex="1">
          {" "}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
          </Routes>
        </Box>
        <Footer />
      </Flex>
    </ChakraProvider>
  );
};

export default App;
