import React, { useState } from "react";
import {
  Box,
  Button,
  Input,
  VStack,
  useToast,
  Heading,
  InputGroup,
  InputRightElement,
  FormControl,
  FormLabel,
} from "@chakra-ui/react";
import API from "../api/axios";

export default function Login() {
  const [show, setShow] = useState(false);
  const handleClick = () => setShow(!show);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const submitHandler = async () => {
    try {
      const { data } = await API.post("/api/auth/login", { email, password });
      localStorage.setItem(
        "userInfo",
        JSON.stringify({ token: data.token, user: data.user })
      );
      window.location.href = "/dashboard";
    } catch (error) {
      toast({
        title: error.response?.data?.message || "Login failed",
        status: "error",
      });
    }
  };

  return (
    <Box maxW="800px" mx="auto">
      {/* <Heading mb={4}>Already A User</Heading> */}
      <VStack spacing="10px">
        <FormControl id="email" isRequired>
          <FormLabel>Email Address</FormLabel>
          <Input
            value={email}
            type="email"
            placeholder="Enter Your Email Address"
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormControl>
        <FormControl id="password" isRequired>
          <FormLabel>Password</FormLabel>
          <InputGroup size="md">
            <Input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type={show ? "text" : "password"}
              placeholder="Enter password"
            />
            <InputRightElement width="4.5rem">
              <Button h="1.75rem" size="sm" onClick={handleClick}>
                {show ? "Hide" : "Show"}
              </Button>
            </InputRightElement>
          </InputGroup>
        </FormControl>
        <Button
          colorScheme="blue"
          width="100%"
          style={{ marginTop: 15 }}
          onClick={submitHandler}
          isLoading={loading}
        >
          Login
        </Button>
      </VStack>
    </Box>
  );
}
