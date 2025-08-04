import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  RadioGroup,
  Radio,
  Stack,
  NumberInput,
  NumberInputField,
  Text,
  VStack,
  FormErrorMessage,
  ModalFooter,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const proteins = [
  "Alligator",
  "Chicken",
  "Medium Shrimp",
  "Pink Key West Shrimp",
  "Squid and Squid Rings",
  "Octopus",
  "Cod",
  "Halibut",
  "Rabbit",
  "Clams",
  "Mussels",
  "Bay Scallops",
  "Medium Scallops",
  "Spanish Chorizo",
];

const veggies = [
  "Lima Beans",
  "Peas",
  "Artichokes",
  "Carrots",
  "Green Beans",
  "Red Bell Pepper",
  "Green Bell Pepper",
  "Yellow Bell Pepper",
];

const MotionModalContent = motion.create(ModalContent);

const ContactOrderModal = ({ isOrderOpen, onOrderClose }) => {
  const [selectedProteins, setSelectedProteins] = useState([]);
  const [selectedVeggies, setSelectedVeggies] = useState([]);
  const [errors, setErrors] = useState({});
  const [contactInfo, setContactInfo] = useState({
    name: "",
    email: "",
    phone: "",
    eventLocation: "",
  });
  const [eventInfo, setEventInfo] = useState({
    knowDate: "yes",
    eventDate: "",
    guests: 0,
  });

  const getMinDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 7); // Add 7 days
    const year = today.getFullYear();
    const month = (today.getMonth() + 1).toString().padStart(2, "0");
    const day = today.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const validateForm = () => {
    let newErrors = {};
    if (!contactInfo.name) newErrors.name = "Name is required.";
    if (!contactInfo.email) newErrors.email = "Email is required.";
    if (!contactInfo.phone) newErrors.phone = "Phone number is required.";
    if (!contactInfo.eventLocation)
      newErrors.eventLocation = "Event location is required.";
    if (!eventInfo.guests) newErrors.guests = "Guest count is required.";
    if (selectedProteins.length === 0)
      newErrors.selectedProteins = "Select at least one protein.";
    if (selectedVeggies.length === 0)
      newErrors.selectedVeggies = "Select at least one veggie.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateIdAdmin = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_ADMIN;
      const templateIdCustomer = import.meta.env
        .VITE_EMAILJS_TEMPLATE_ID_CUSTOMER;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      const templateParams = {
        ...contactInfo,
        ...eventInfo,
        selectedProteins: selectedProteins.join(", ") || "N/A",
        selectedVeggies: selectedVeggies.join(", ") || "N/A",
      };

      emailjs
        .send(serviceId, templateIdAdmin, templateParams, publicKey)
        .then(() => console.log("Admin email sent"))
        .catch((error) => console.log("Admin email error:", error.text));

      emailjs
        .send(serviceId, templateIdCustomer, templateParams, publicKey)
        .then(() => console.log("Customer email sent"))
        .catch((error) => console.log("Customer email error:", error.text));

      onOrderClose(); // Close the order form
      setSuccessModalOpen(true); // Open success modal
      setTimeout(() => setSuccessModalOpen(false), 5000); // Auto-close success modal after 5 seconds
    }
  };

  const toggleSelection = (item, list, setList) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const formatPhoneNumber = (value) => {
    if (!value) return value;
    // Remove all non-digits
    const phoneNumber = value.replace(/[^\d]/g, "");
    const phoneNumberLength = phoneNumber.length;

    if (phoneNumberLength < 4) {
      return phoneNumber;
    }
    if (phoneNumberLength < 7) {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
    }
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(
      3,
      6
    )}-${phoneNumber.slice(6, 10)}`;
  };

  return (
    <>
      {/* Main Order Modal */}
      <Modal isOpen={isOrderOpen} onClose={onOrderClose} size="xl" isCentered>
        <ModalOverlay />
        <MotionModalContent
          borderRadius="2xl"
          p={4}
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <ModalHeader>Get a Quote for Your Event</ModalHeader>
          <ModalCloseButton />
          <ModalBody overflowY="auto" maxHeight="70vh">
            <form onSubmit={handleSubmit}>
              <VStack spacing={4}>
                <FormControl isInvalid={errors.name}>
                  <FormLabel>Name</FormLabel>
                  <Input
                    value={contactInfo.name}
                    onChange={(e) =>
                      setContactInfo({ ...contactInfo, name: e.target.value })
                    }
                  />
                  <FormErrorMessage>{errors.name}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={errors.email}>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    value={contactInfo.email}
                    onChange={(e) =>
                      setContactInfo({ ...contactInfo, email: e.target.value })
                    }
                  />
                  <FormErrorMessage>{errors.email}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={errors.phone}>
                  <FormLabel>Phone</FormLabel>
                  <Input
                    value={contactInfo.phone}
                    onChange={(e) => {
                      const formattedPhone = formatPhoneNumber(e.target.value);
                      setContactInfo({ ...contactInfo, phone: formattedPhone });
                    }}
                  />
                  <FormErrorMessage>{errors.phone}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={errors.eventLocation}>
                  <FormLabel>Event Location</FormLabel>
                  <Input
                    value={contactInfo.eventLocation}
                    onChange={(e) =>
                      setContactInfo({
                        ...contactInfo,
                        eventLocation: e.target.value,
                      })
                    }
                  />
                  <FormErrorMessage>{errors.eventLocation}</FormErrorMessage>
                </FormControl>

                <FormControl>
                  <FormLabel>Do you know your event date?</FormLabel>
                  <RadioGroup
                    value={eventInfo.knowDate}
                    onChange={(val) =>
                      setEventInfo({ ...eventInfo, knowDate: val })
                    }
                  >
                    <Stack direction="row">
                      <Radio value="yes">Yes</Radio>
                      <Radio value="no">No</Radio>
                    </Stack>
                  </RadioGroup>
                </FormControl>

                {eventInfo.knowDate === "yes" && (
                  <FormControl>
                    <FormLabel>Event Date (minimum 7 days out)</FormLabel>
                    <Input
                      type="date"
                      min={getMinDate()}
                      value={eventInfo.eventDate}
                      onChange={(e) =>
                        setEventInfo({
                          ...eventInfo,
                          eventDate: e.target.value,
                        })
                      }
                    />
                  </FormControl>
                )}

                <FormControl isInvalid={errors.guests}>
                  <FormLabel>Expected Number of Guests</FormLabel>
                  <NumberInput
                    min={1}
                    value={eventInfo.guests}
                    onChange={(valueString, valueNumber) =>
                      setEventInfo({ ...eventInfo, guests: valueNumber })
                    }
                  >
                    <NumberInputField />
                  </NumberInput>
                  <FormErrorMessage>{errors.guests}</FormErrorMessage>
                </FormControl>

                <Text fontWeight="bold" pt={4}>
                  All Paellas include onion, garlic, saffron, rice, lemon
                  wedges, Spanish sweet paprika, and other customary spices.
                </Text>

                <FormControl isInvalid={errors.selectedProteins}>
                  <FormLabel>Select Your Proteins</FormLabel>
                  <Stack>
                    {proteins.map((protein) => (
                      <label
                        key={protein}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedProteins.includes(protein)}
                          onChange={() =>
                            toggleSelection(
                              protein,
                              selectedProteins,
                              setSelectedProteins
                            )
                          }
                          style={{
                            transform: "scale(1.2)",
                            border: "2px solid black",
                          }}
                        />
                        {protein}
                      </label>
                    ))}
                  </Stack>
                  <FormErrorMessage>{errors.selectedProteins}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={errors.selectedVeggies}>
                  <FormLabel>Select Your Veggies</FormLabel>
                  <Stack>
                    {veggies.map((veggie) => (
                      <label
                        key={veggie}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedVeggies.includes(veggie)}
                          onChange={() =>
                            toggleSelection(
                              veggie,
                              selectedVeggies,
                              setSelectedVeggies
                            )
                          }
                          style={{
                            transform: "scale(1.2)",
                            border: "2px solid black",
                          }}
                        />
                        {veggie}
                      </label>
                    ))}
                  </Stack>
                  <FormErrorMessage>{errors.selectedVeggies}</FormErrorMessage>
                </FormControl>

                <Text fontSize="sm" pt={6} textAlign="center">
                  This information helps us give you an accurate quote. (Minimum
                  charges may apply.)
                </Text>

                <Button type="submit" colorScheme="yellow" width="full" mt={4}>
                  Submit Quote Request
                </Button>
              </VStack>
            </form>
          </ModalBody>
        </MotionModalContent>
      </Modal>

      {/* Success Modal */}
    </>
  );
};

export default ContactOrderModal;
