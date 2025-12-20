import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Typography, TextField, Button } from "@mui/material";
import fetchModel from "../../lib/fetchModelData";

function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);
  const [newComment, setNewComment] = useState({});

  // load photos
  useEffect(() => {
    fetchModel(`/photos/photosOfUser/${userId}`).then((data) =>
      setPhotos(data)
    );
  }, [userId]);

  // add comment
  const handleAddComment = async (photoId) => {
    const commentText = newComment[photoId];
    if (!commentText || commentText.trim() === "") {
      alert("Comment cannot be empty");
      return;
    }

    try {
      await fetch(
        "http://localhost:8081/comments/commentsOfPhoto/" + photoId,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ comment: commentText }),
        }
      );

      // reload photos immediately
      const updatedPhotos = await fetchModel(
        `/photos/photosOfUser/${userId}`
      );
      setPhotos(updatedPhotos);

      // clear input of this photo
      setNewComment({
        ...newComment,
        [photoId]: "",
      });
    } catch (err) {
      alert("Failed to add comment");
    }
  };

  if (!photos) return <div>Loading...</div>;

  return (
    <div>
      <Typography variant="h5" gutterBottom>
        User Photos
      </Typography>

      {photos.map((photo) => (
        <div key={photo._id} style={{ marginBottom: 30 }}>
          <img
            src={`/images/${photo.file_name}`}
            alt="User"
            style={{ maxWidth: "100%" }}
          />

          <Typography variant="body2" color="text.secondary">
            Date: {new Date(photo.date_time).toLocaleString()}
          </Typography>

          {/* COMMENTS */}
          {photo.comments?.map((comment) => (
            <div key={comment._id} style={{ marginLeft: 20, marginTop: 5 }}>
              <Typography variant="subtitle2">
                {comment.user.first_name} {comment.user.last_name}
              </Typography>
              <Typography variant="body2">
                {comment.comment}
              </Typography>
            </div>
          ))}

          {/* ADD COMMENT */}
          <div style={{ marginTop: 10, marginLeft: 20 }}>
            <TextField
              size="small"
              fullWidth
              placeholder="Add a comment..."
              value={newComment[photo._id] || ""}
              onChange={(e) =>
                setNewComment({
                  ...newComment,
                  [photo._id]: e.target.value,
                })
              }
            />
            <Button
              variant="contained"
              size="small"
              style={{ marginTop: 5 }}
              onClick={() => handleAddComment(photo._id)}
            >
              Submit
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserPhotos;
