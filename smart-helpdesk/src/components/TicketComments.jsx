import React, { useState } from "react";
import "./TicketComments.css";

export default function TicketComments({ comments = [], onAddComment }) {
  const [newComment, setNewComment] = useState("");
  const [attachments, setAttachments] = useState([]);

  const handleFileChange = (e) => {
    setAttachments(Array.from(e.target.files));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newComment.trim() === "" && attachments.length === 0) {
      alert("Please add a comment or attach files.");
      return;
    }
    try {
      await onAddComment(newComment, attachments);
      setNewComment("");
      setAttachments([]);
      e.target.reset();  // Reset file input
    } catch (err) {
      alert(
        "Failed to add comment: " +
        (err.response?.data?.message || err.message || JSON.stringify(err.response?.data) || err)
      );
    }
  };

  return (
    <div className="comments-container">
      <h3>Comments</h3>
      <ul className="comment-list">
        {comments.length === 0 && <p>No comments yet.</p>}
        {comments.map((comment, idx) => (
          <li key={idx} className="comment-item">
            <p>{comment.text}</p>
            {comment.attachments && comment.attachments.length > 0 && (
              <div className="attachments">
                {comment.attachments.map((file, i) => (
                  <a
                    key={i}
                    href={file.url || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="attachment-link"
                  >
                    {file.name || `Attachment ${i + 1}`}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>

      <form className="comment-form" onSubmit={handleSubmit}>
        <textarea
          rows={3}
          placeholder="Add a comment..."
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
        />
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="file-input"
        />
        <button type="submit">Post Comment</button>
      </form>
    </div>
  );
}
