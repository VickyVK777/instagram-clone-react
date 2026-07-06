import React from 'react'

function Sidebar() {
  return (
    <div className ="m-3 position-fixed">
    
        <img className = "ig-text" src = "src\assets\Instagram-Text.webp" alt = "Instagram Text" />
        <div className = "sidebar-text d-flex flex-column gap-3">
        <div><i className="bi bi-house"></i>Home</div>
        <div><i className="bi bi-search"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div>
        <div><i className="bi bi-person-video2"></i>Reels</div>
        <div><i className="bi bi-chat-dots"></i>Messages</div>
        <div><i className="bi bi-heart"></i>Notifications</div>
        <div><i className="bi bi-plus-lg"></i>Create</div>
        <div><i className="bi bi-person"></i>Profile</div>
        
    </div>
    <div  className= "sidebar-down position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
        <div><i className="bi bi-threads"></i>Threads</div>
        <div><i className="bi bi-list"></i>More</div>
    </div>
    </div>
  )
}

export default Sidebar