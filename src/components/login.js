import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { useState } from "react";
import { Box, Button,Flex,Heading,Input } from "@chakra-ui/react";
import { toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      toast.success("Login successful");
      navigate('/todos');
    } catch (err) {
     toast.error("Invalid credentials");
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center" bg="gray.100" >
  <Box p={6} w="100%" maxW="400px" bg="white" borderRadius="md" boxShadow="md" >
    <Heading mb={4} textAlign="center"> Login </Heading>
    <Input mb={3} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
    <Input mb={4} type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
    <Button w="100%" colorScheme="teal" onClick={handleLogin} >
      Login
    </Button>
  </Box>
</Flex>
  );
}

export default Login;
