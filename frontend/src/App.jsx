import React,{useState,useEffect} from 'react'
import {mockMentors} from './data/mockMentor'
import FilterSection from './components/FilterSection'
import MentorCard from './components/MentorCard'
import ForumPost from './components/ForumPost'
import './App.css'



export default function App() {
  const [activeTab, setActiveTab] = useState('mentors');
  const [searchQuery, setSearchQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [domainFilter, setDomainFilter] = useState('');
  
  const [posts, setPosts] = useState([]);
  const [bookings, setBookings] = useState([]);
  
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');

  const [postTitle, setPostTitle] = useState('');
  const [postTag, setPostTag] = useState('#General');

  useEffect(() => {
    fetch('https://alumni-mentorship-portal-2.onrender.com/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error("Error fetching posts:", err));

    fetch('https://alumni-mentorship-portal-2.onrender.com/api/bookings')
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => console.error("Error fetching bookings:", err));
  }, []);

  const filteredMentors = mockMentors.filter(mentor => {
    const matchesName = mentor.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCompany = companyFilter === "" || mentor.company === companyFilter;
    const matchesDomain = domainFilter === "" || mentor.domain === domainFilter;
    return matchesName && matchesCompany && matchesDomain;
  });

  const openBookingModal = (mentor) => {
    setSelectedMentor(mentor);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime) return;

    const newBooking = {
      mentorName: selectedMentor.name,
      company: selectedMentor.company,
      date: bookingDate,
      time: bookingTime,
      status: "Pending"
    };

    fetch('https://alumni-mentorship-portal-2.onrender.com/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBooking)
    })
      .then(res => res.json())
      .then(savedBooking => {
        setBookings([savedBooking, ...bookings]);
        setSelectedMentor(null);
        setBookingDate('');
        setBookingTime('');
        setActiveTab('dashboard');
      })
      .catch(err => console.error("Error creating booking:", err));
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postTitle.trim()) return;

    const newPost = {
      id: Date.now(),
      title: postTitle,
      author: "You (NSUT Student)",
      tag: postTag,
      likes: 0,
      comments: []
    };

    fetch('https://alumni-mentorship-portal-2.onrender.com/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newPost)
    })
      .then(res => res.json())
      .then(savedPost => {
        setPosts([savedPost, ...posts]);
        setPostTitle('');
        setPostTag('#General');
      })
      .catch(err => console.error("Error creating post:", err));
  };

  const getTodayDateString = () => {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();

    if (month < 10) month = `0${month}`;
    if (day < 10) day = `0${day}`;

    return `${year}-${month}-${day}`;
  };

  return (
    <div className="app-container">
      <header className="nsut-header">
        <div className="header-content">
          <h1>NSUT Alumni Connect</h1>
          <p>Netaji Subhas University of Technology Mentorship & Community Portal</p>
        </div>
        
        <div className="tabs-container">
          <button 
            className={`tab-btn ${activeTab === 'mentors' ? 'active' : ''}`}
            onClick={() => setActiveTab('mentors')}
          >
            🔍 Find Mentors
          </button>
          <button 
            className={`tab-btn ${activeTab === 'forum' ? 'active' : ''}`}
            onClick={() => setActiveTab('forum')}
          >
            💬 Discussion Forum
          </button>
          <button 
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            📊 My Dashboard
          </button>
        </div>
      </header>

      <main className="main-content">
        {activeTab === 'mentors' && (
          <div>
            <FilterSection 
              setSearchQuery={setSearchQuery}
              setCompanyFilter={setCompanyFilter}
              setDomainFilter={setDomainFilter}
            />
            <div className="results-count">
              Found {filteredMentors.length} alumni matching your criteria
            </div>
            <div className="mentor-grid">
              {filteredMentors.length > 0 ? (
                filteredMentors.map(mentor => (
                  <div key={mentor.id} className="mentor-card-wrapper">
                    <MentorCard mentor={mentor} />
                    <button className="book-btn-fixed" onClick={() => openBookingModal(mentor)}>
                      📅 Book Session
                    </button>
                  </div>
                ))
              ) : (
                <div className="no-results">No NSUT Alumni found with these filters.</div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'forum' && (
          <div className="forum-section">
            <h2>NSUT Community Discussions</h2>
            
            <form onSubmit={handleCreatePost} className="create-post-form">
              <h3>Start a New Discussion</h3>
              <div className="form-row">
                <input 
                  type="text" 
                  placeholder="What is your question or topic?"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  className="post-title-input"
                  required
                />
                <select 
                  value={postTag} 
                  onChange={(e) => setPostTag(e.target.value)}
                  className="post-tag-select"
                >
                  <option value="#General">#General</option>
                  <option value="#Internships">#Internships</option>
                  <option value="#Placement">#Placement</option>
                  <option value="#CollegeLife">#CollegeLife</option>
                </select>
                <button type="submit" className="post-submit-btn">Post</button>
              </div>
            </form>

            <div className="forum-grid">
              {posts.map(post => (
                <ForumPost key={post.id || post._id} post={post} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="dashboard-section">
            <h2>Student Dashboard</h2>
            <p className="dashboard-welcome">Welcome back, Student! Track your mentorship schedule below.</p>
            
            <div className="booking-list">
              <h3>Your Mentorship Bookings ({bookings.length})</h3>
              {bookings.length > 0 ? (
                <div className="booking-table-wrapper">
                  <table className="booking-table">
                    <thead>
                      <tr>
                        <th>Mentor Name</th>
                        <th>Company</th>
                        <th>Scheduled Date</th>
                        <th>Time Slot</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(booking => (
                        <tr key={booking.id || booking._id}>
                          <td><strong>{booking.mentorName}</strong></td>
                          <td><span className="company-tag">{booking.company}</span></td>
                          <td>{booking.date}</td>
                          <td>{booking.time}</td>
                          <td>
                            <span className={`status-badge ${booking.status.toLowerCase()}`}>
                              {booking.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="no-results">You haven't requested any mentorship sessions yet.</div>
              )}
            </div>
          </div>
        )}
      </main>

      {selectedMentor && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Request Mentorship Session</h3>
            <p>Booking a 1-on-1 session with <strong>{selectedMentor.name}</strong> ({selectedMentor.company})</p>
            
            <form onSubmit={handleConfirmBooking} className="modal-form">
              <div className="form-group-block">
                <label>Select Date:</label>
                <input 
                  type="date" 
                  required 
                  min={getTodayDateString()}
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  className="modal-custom-input"
                />
              </div>
              
              <div className="form-group-block">
                <label>Select Available Time Slot:</label>
                <select
                  required
                  value={bookingTime}
                  onChange={(e) => setBookingTime(e.target.value)}
                  className="modal-custom-select"
                >
                  <option value="">-- Choose an available slot --</option>
                  <option value="04:00 PM - 04:30 PM">04:00 PM - 04:30 PM (Available)</option>
                  <option value="05:00 PM - 05:30 PM">05:00 PM - 05:30 PM (Available)</option>
                  <option value="06:00 PM - 06:30 PM">06:00 PM - 06:30 PM (Available)</option>
                  <option value="07:30 PM - 08:00 PM">07:30 PM - 08:00 PM (Available)</option>
                </select>
              </div>
              
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setSelectedMentor(null)}>
                  Cancel
                </button>
                <button type="submit" className="confirm-btn">
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}