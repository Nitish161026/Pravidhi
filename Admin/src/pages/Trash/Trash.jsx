import React, { useEffect, useState } from "react";
import "./Trash.css";

const Trash = () => {
    const [trashedUsers, setTrashUsers] = useState([]);
    const [unbanningUserId, setUnbanningUserId] = useState(null);

    // Fetch trashed users
    const fetchTrash = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/users/trash");
            const data = await response.json();
            setTrashUsers(data);
        } catch (error) {
            console.log("Error loading trash:", error);
        }
    };

    // Unban user function
    const handleUnban = async (userId) => {
        try {
            setUnbanningUserId(userId);
            const response = await fetch(`http://localhost:5000/api/users/unban/${userId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const data = await response.json();
            
            if (data.success) {
                // Remove the user from the trash list
                setTrashUsers(prev => prev.filter(user => user._id !== userId));
                // Show success message (you can add toast notification here)
                console.log("User unbanned successfully");
            } else {
                console.error("Failed to unban user:", data.message);
            }
        } catch (error) {
            console.error("Error unbanning user:", error);
        } finally {
            setUnbanningUserId(null);
        }
    };

    useEffect(() => {
        fetchTrash();
    }, []);

    return (
        <div className="trash-page">
            <div className="trash-header">
                <h1 className="trash-title">🗑️ Trash Bin</h1>
                <p className="trash-subtitle">Manage banned accounts and restore access</p>
                <div className="trash-stats">
                    <span className="user-count">{trashedUsers.length} Banned Users</span>
                </div>
            </div>

            {trashedUsers.length === 0 ? (
                <div className="empty-trash">
                    <div className="empty-icon">🎉</div>
                    <h2>No Banned Users</h2>
                    <p>All users are currently active and in good standing!</p>
                </div>
            ) : (
                <div className="trash-grid">
                    {trashedUsers.map((user) => (
                        <div key={user._id} className="trash-card">
                            <div className="card-glow"></div>
                            
                            <div className="trash-card-header">
                                <div className="user-info">
                                    <div className="user-avatar">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h2>{user.name}</h2>
                                        <span className="user-id">ID: {user._id.slice(-6)}</span>
                                    </div>
                                </div>
                                <span className="trash-badge">
                                    <span className="badge-icon">🚫</span>
                                    Banned
                                </span>
                            </div>

                            <div className="user-details">
                                <div className="detail-item">
                                    <span className="detail-icon">📧</span>
                                    <div>
                                        <span className="detail-label">Email</span>
                                        <span className="detail-value">{user.email}</span>
                                    </div>
                                </div>
                                
                                <div className="detail-item">
                                    <span className="detail-icon">📅</span>
                                    <div>
                                        <span className="detail-label">Banned On</span>
                                        <span className="detail-value">{new Date(user.updatedAt).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="status-section">
                                <div className="status-indicator">
                                    <span className="status-dot banned"></span>
                                    <span className="status-text">Account access restricted</span>
                                </div>
                            </div>

                            <div className="card-actions">
                                <button 
                                    className={`unban-btn ${unbanningUserId === user._id ? 'loading' : ''}`}
                                    onClick={() => handleUnban(user._id)}
                                    disabled={unbanningUserId === user._id}
                                >
                                    {unbanningUserId === user._id ? (
                                        <>
                                            <span className="loading-spinner"></span>
                                            Unbanning...
                                        </>
                                    ) : (
                                        <>
                                            <span className="btn-icon">🔓</span>
                                            Restore Access
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Trash;
