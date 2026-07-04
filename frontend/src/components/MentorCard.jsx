import React from 'react';

export default function MentorCard({ mentor }) {
  
  const handleBooking = () => {
    alert(`Request sent to ${mentor.name}! Your Organizing Committee will verify and notify you.`);
  };

  return (
    <div className="mentor-card">
      <div className="card-header">
        <h3>{mentor.name}</h3>
        <span className="batch-badge">Batch of {mentor.gradYear}</span>
      </div>
      
      <p className="mentor-meta">
        <strong>{mentor.domain}</strong> at <span className="company-tag">{mentor.company}</span>
      </p>
      
      <p className="mentor-bio">{mentor.bio}</p>
      
      <div className="mentor-footer">
        <p className="availability">🕒 {mentor.availability}</p>
        <button className="book-btn" onClick={handleBooking}>Book Session</button>
      </div>
    </div>
  );
}