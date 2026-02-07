import api from "../api/api";
import { useEffect, useState } from "react";
import {toast} from "react-toastify";
import { Box, Button,Flex,Heading,Input, Table, Tr, Th, Tbody,Td, Thead, HStack, VStack,
  Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay,
  Checkbox, Text, IconButton
 } from "@chakra-ui/react";
 import { MdDelete } from "react-icons/md";
 import { IoAdd } from "react-icons/io5";



function TodoList() {
  const [todos, setTodos] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [newTitle, setNewTitle]= useState("");
  const [newDescription, setNewDescription]=useState("");
  const [title, setTitle]= useState("");
  const [description, setDescription]=useState("");
  const [showAddModal, setShowAddModal]=useState(false);
  const [totalPages,setTotalPages]= useState(0);
  const [currentPage,setCurrentPage] = useState(0);

  useEffect(() =>{
    fetchPageTodos();
  },[]);

  const fetchTodos =async() => {
    try{
    const res= await api.get("/api/v1/todo");
    setTodos(res.data);
    }catch(err){
      console.log(err);
    }
  };

  const handleDelete= async(id)=> {
    try{
      const res = await api.delete(`/api/v1/todo/${id}`);
      fetchTodos();
      toast.success("Todo delete successfully");
    }catch (err) {
      console.log(err);
      toast.error("Invalid credentials");
    }
  };

  const openEditModal = (todo) =>{
    setSelectedTodo(todo);
    setTitle(todo.title);
    setDescription(todo.description);
    setShowEditModal(true);
  }

  const closeEditModal =()=>{
    setShowEditModal(false);
    setSelectedTodo(null);
  }

  const openAddModal =()=>{setShowAddModal(true)};
  const closeAddModal =() =>{
    setShowAddModal(false);
    setNewTitle("");
    setNewDescription("");
  };

  const updateTodo = async()=>{
    try{
    const res = await api.put("api/v1/todo/update",{
      "id":selectedTodo.id,
      "title":title,
      "description":description,
      "isCompleted":false
    });
    closeEditModal();
    fetchPageTodos();
    toast.success("Todo updated successfully");
  }catch(err){
    console.log(err);
    toast.error("Todo not Found");
  }
  };

  const updateStatus = async(todo,completed)=>{
    try{
      const res= await api.put("api/v1/todo/update",{
        "id":todo.id,
        "title":todo.title,
        "description":todo.description,
        "isCompleted":completed
      });
      fetchPageTodos();
      toast.success("Status updated successfully");
    }catch(err){
      console.log(err);
      toast.error("Status not Updated")
    }
  };

  const addTodo =async() =>{
    try{
      const res = await api.post("api/v1/todo/create",{
        "title":newTitle,
        "description":newDescription,
        "isCompleted":false
      });
      closeAddModal();
      fetchPageTodos();
      toast.success("Todo created successfully");
    }catch(err){
      console.log(err);
      toast.error("Invalid todo")
    }
  }

  const fetchPageTodos = async (page = 0) => {
  const res = await api.get("/api/v1/todo/page", {
    params: {
      page: page,
      size: 5,
    },
  });

  setTodos(res.data.content);
  setTotalPages(res.data.totalPages);
  setCurrentPage(res.data.number);
  
};


  return (
    <>
    <Flex p={12} align="center" justify="center">
      <Box p={10} bg="white" borderRadius="ml" boxShadow="ml">
        <HStack justify="center" spacing={4}>
          <Heading textAlign="center" p={4}>Todo List</Heading>
          <Button  leftIcon={<IoAdd/>} onClick={()=> openAddModal()} colorScheme="green">
                        Add new
          </Button>
       </HStack>
        <Table>
          <Thead>
          <Tr>
            <Th textAlign="center" fontSize="lg">Title</Th>
            <Th textAlign="center" fontSize="lg">Description</Th>
            <Th textAlign="center" fontSize="lg">Status</Th>
            <Th textAlign="center" fontSize="lg">Actions</Th>
          </Tr>
          </Thead>
          <Tbody>
            {todos.map((todos,index) => (
                <Tr key={index}>
                    <Td textAlign="center">{todos.title}</Td>
                    <Td textAlign="center">{todos.description}</Td>
                    <Td textAlign="center">
                      <Checkbox isChecked={todos.isCompleted} onChange={(e)=>{updateStatus(todos,e.target.checked)}} colorScheme="green"></Checkbox>
                    </Td>
                   
                    <Td justify="center">
                      <HStack spacing={4}>
                     <Button  onClick={()=> openEditModal(todos)} colorScheme="blue">
                       Edit
                     </Button>
                      <IconButton  icon={<MdDelete/>} onClick={()=> handleDelete(todos.id)} colorScheme="red" />
                     </HStack>
                    </Td>                   
                </Tr>
            ))}
        </Tbody>  
        </Table>
         <HStack mt={4} justify="center">
    <Button
      onClick={() => fetchPageTodos(currentPage - 1)}
      isDisabled={currentPage === 0}
      colorScheme="green"
    >
      Previous
    </Button>

    <Text>
      Page {currentPage + 1} of {totalPages}
    </Text>

    <Button
      onClick={() => fetchPageTodos(currentPage + 1)}
      isDisabled={currentPage === totalPages - 1}
      colorScheme="green"
    >
      Next
    </Button>
  </HStack>
     </Box>
    </Flex>
      {showEditModal && (
       <Modal isOpen={openEditModal} onClose={closeEditModal}>
        <ModalOverlay/>
        <ModalContent>
          <ModalHeader>Edit Todo</ModalHeader>
          <ModalCloseButton/>
          <ModalBody>
            <VStack spacing={4}>
            <Input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
            <Input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description"/>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={4}>
            <Button onClick={updateTodo} colorScheme="blue">Update</Button>
            <Button onClick={closeEditModal} colorScheme="red">Cancel</Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
       </Modal>
      )}
      
      {showAddModal && (
       <Modal isOpen={openAddModal} onClose={closeAddModal}>
        <ModalOverlay/>
        <ModalContent>
          <ModalHeader>Add New Todo</ModalHeader>
          <ModalCloseButton/>
          <ModalBody>
            <VStack spacing={4}>
            <Input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Title" />
            <Input type="text" value={newDescription} onChange={(e) => setNewDescription(e.target.value)} placeholder="Description"/>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={4}>
            <Button onClick={addTodo} colorScheme="green">Add</Button>
            <Button onClick={closeAddModal} colorScheme="red">Cancel</Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
       </Modal>
      )}
    </>
  );
}

export default TodoList;
