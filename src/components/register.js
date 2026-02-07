import api from "../api/api"
import {  useState } from "react"
import { useNavigate } from "react-router-dom";
import { Box, Button,Flex,Heading,Input } from "@chakra-ui/react";
import {toast} from "react-toastify";


function Register(){
    const[email, setEmail]=useState("");
    const[password,setPassword]=useState("");
    const navigate= useNavigate();

    const handleRegister = async()=> {
        try{
            const res= await api.post("/auth/register", {
        email:email,
        password:password,
      });
      toast.success("Registerd successful");
      navigate('/');
        }catch (err) {
         const errorMessage = err.response?.data || "Registration failed";
         toast.error(errorMessage);
    }
    };

    return(
        // <div>
        //     <h1>Register User</h1>
        //     <input placeholder="Email" onChange={e => setEmail(e.target.value)}/>
        //     <input placeholder="Password" onChange={e=> setPassword(e.target.value)}/>
        //     <button onClick={handleRegister}>Register</button>
        // </div>
        <Flex minH="100vh" align="center" justify="center">
            <Box p={6} w="100%" maxW="400px" bg="white" borderRadius="md" boxShadow="md">
                <Heading mb={4} textAlign="center">Register User</Heading>
                <Input mb={3} placeholder="Email" onChange={e => setEmail(e.target.value)}/>
                <Input mb={4} type="password" placeholder="Password" onChange={e => setPassword(e.target.value)}/>
                <Button w="100%" onClick={handleRegister} colorScheme="green">Register</Button>
            </Box>

        </Flex>
    );
        
    
}

export default Register;