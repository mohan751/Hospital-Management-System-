import React from "react";
import "./Header.css";
import { Avatar, HStack, Stack, Text } from "@chakra-ui/react"

const users = [
  {
    id: "2",
    name: "Melissa Jones",
    email: "melissa.jones@example.com",
    avatar: "https://i.pravatar.cc/300?u=po",
  },
];

function Header() {
  return (
    <div className="header">
      <h3>Dashboard</h3>

      <div className="user">
                  <Stack gap="8">
              {users.map((user) => (
                <HStack key={user.email} gap="4">
                  <Avatar.Root>
                    <Avatar.Fallback name={user.name} />
                    <Avatar.Image src={user.avatar} />
                  </Avatar.Root>
                  <Stack gap="0">
                    <Text fontWeight="medium">{user.name}</Text>
                    <Text color="fg.muted" textStyle="sm">
                      {user.email}
                    </Text>
                  </Stack>
                </HStack>
              ))}
            </Stack>
        {/* <span>Ella Jones</span>
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
        /> */}
      </div>
    </div>
  );
}

export default Header;