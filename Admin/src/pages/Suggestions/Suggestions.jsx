import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Suggestions.css";

const Suggestions = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/suggestions");

        // ✅ Ensure we always set an array
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.suggestions || [];

        console.log("Fetched suggestions:", data);
        setSuggestions(data);
      } catch (err) {
        console.error("Error fetching suggestions:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSuggestions();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this suggestion?")) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/suggestions/${id}`);
      setSuggestions(suggestions.filter((item) => item._id !== id));
      alert("Suggestion deleted successfully!");
    } catch (err) {
      console.error("Error deleting suggestion:", err);
      alert("Failed to delete suggestion. Please try again.");
    }
  };

  return (
    <div className="suggestions-page">
      <h1 className="suggestions-heading">Community Suggestions 💡</h1>

      {loading ? (
        <p className="loading">Loading suggestions...</p>
      ) : suggestions.length === 0 ? (
        <p className="no-data">No suggestions yet. Be the first to share!</p>
      ) : (
        <div className="suggestions-grid">
          {suggestions.map((item) => (
            <div key={item._id} className="suggestion-card">
              <h2>{item.title || "Untitled"}</h2>
              <p>{item.message || "No description provided."}</p>

              <div className="meta">
                <span className="category">{item.category || "General"}</span>
                <span className={`priority ${item.priority?.toLowerCase()}`}>
                  {item.priority || "Normal"}
                </span>
              </div>

              <div className="user-info">
                <p>
                  <strong>By:</strong>{" "}
                  {item.isAnonymous
                    ? "Anonymous"
                    : item.userName || "Unknown"}
                </p>
                {item.userEmail && (
                  <p className="email">{item.userEmail}</p>
                )}
              </div>

              {item.attachments?.length > 0 && (
                <div className="attachments">
                  <p><strong>Attachments:</strong></p>
                  <div className="attachments-list">
                    {item.attachments.map((file, index) => {
                      const fileUrl = `http://localhost:5000${file}`;
                      const fileName = file.split("/").pop();
                      const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(fileName);
                      
                      return (
                        <div key={index} className="attachment-item">
                          {isImage && (
                            <img 
                              src={fileUrl} 
                              alt={fileName} 
                              className="attachment-preview"
                            />
                          )}
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="attachment-link"
                          >
                            📎 {fileName}
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <button
                className="delete-btn"
                onClick={() => handleDelete(item._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Suggestions;
