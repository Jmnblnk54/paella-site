import { useEffect, useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Fade,
} from "@chakra-ui/react";

const SuccessModal = ({ isSuccessOpen, onSuccessClose }) => {
  const [visible, setVisible] = useState(successModalOpen);

  useEffect(() => {
    if (isSuccessOpen) {
      setVisible(true); // Show fade in
      const timer = setTimeout(() => {
        setVisible(false); // Start fade out
        setTimeout(() => {
          onClose(); // Actually close after fade out finishes
        }, 300); // Wait for fade animation (~300ms)
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isSuccessOpen, onSuccessClose]);

  return (
    <Modal isOpen={isSuccessOpen} onClose={onSuccessClose} isCentered size="sm">
      <ModalOverlay />
      <Fade in={visible}>
        <ModalContent p={6} textAlign="center">
          <ModalHeader>Success!</ModalHeader>
          <ModalBody>Your quote request has been sent successfully.</ModalBody>
          <ModalFooter>
            <Button onClick={onClose} colorScheme="green">
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Fade>
    </Modal>
  );
};

export default SuccessModal;
