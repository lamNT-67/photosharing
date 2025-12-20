import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { List, ListItem, ListItemText } from "@mui/material";
import fetchModel from "../../lib/fetchModelData";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchModel("/users/list").then((data) => setUsers(data));
  }, []);

  return (
    <List>
      {users.map((user) => (
        <ListItem key={user._id}>
          <Link to={`/users/${user._id}`}>
            <ListItemText primary={`${user.first_name} ${user.last_name}`} />
          </Link>
        </ListItem>
      ))}
    </List>
  );
}

export default UserList;
