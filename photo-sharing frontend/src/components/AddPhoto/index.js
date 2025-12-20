import React, { useState } from "react";
import { Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function AddPhoto() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a photo");
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    try {
      await fetch("http://localhost:8081/photos/new", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      alert("Photo uploaded successfully");
      navigate(`/users/${JSON.parse(localStorage.getItem("user"))._id}`);
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div>
      <Typography variant="h5">Upload New Photo</Typography>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      <Button variant="contained" onClick={handleUpload}>
        Upload
      </Button>
    </div>
  );
}

export default AddPhoto;
