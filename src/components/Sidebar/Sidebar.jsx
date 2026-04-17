import React from "react";
import "./Sidebar.css";
import { Avatar, Stack, Text } from "@chakra-ui/react";

  const user = {
    name: "Melissa Jones",
    avatar: "https://i.pravatar.cc/300?u=po",
  };

function Sidebar() {


  return (
    
    <div className="sidebar">

      <Stack align="center" mt="30px" mb="50px">
        
        <Avatar.Root boxSize="80px" shape="rounded">
          <Avatar.Image src={user.avatar} />
          <Avatar.Fallback name={user.name} />
        </Avatar.Root>

        <Text fontSize="sm" color="white">
          {user.name}
        </Text>

      </Stack>
    

      <ul>
        <li>Dashboard</li>
        <li>Appointments</li>
        <li>Doctors</li>
        <li>Patients</li>
        <li>Settings</li>
        <li>Logout</li>
      </ul>

      

    </div>
    
  );
}

export default Sidebar;