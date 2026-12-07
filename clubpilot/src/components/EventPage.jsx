import React, { useState } from 'react';
import './EventPage.css';
import Sidebar from './Sidebar';

function EventPage({ setCurrentPage }) {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Tech Meetup 2026',
      date: 'Aug 25, 2026',
      time: '10:00 AM - 1:00 PM',
      venue: 'Room 101, Main Building',
      description: 'Join us for an exciting tech meetup with industry experts.',
      status: 'upcoming',
      category: 'tech',
      icon: '💻'
    },
    {
      id: 2,
      title: 'Annual Cultural Fest',
      date: 'Sep 5, 2026',
      time: '2:00 PM - 5:00 PM',
      venue: 'Seminar Hall',
      description: 'Plan the biggest cultural fest of the year.',
      status: 'upcoming',
      category: 'cultural',
      icon: '🎭'
    },
    {
      id: 3,
      title: 'Football Tournament',
      date: 'Aug 20, 2026',
      time: '8:00 AM - 6:00 PM',
      venue: 'Sports Ground',
      description: 'Inter-college football tournament with 8 teams.',
      status: 'ongoing',
      category: 'sports',
      icon: '⚽'
    },
    {
      id: 4,
      title: 'UI/UX Design Workshop',
      date: 'Aug 15, 2026',
      time: '11:00 AM - 3:00 PM',
      venue: 'Design Studio',
      description: 'Learn the basics of UI/UX design.',
      status: 'completed',
      category: 'workshop',
      icon: '📚'
    },
    {
      id: 5,
      title: 'Club Orientation Day',
      date: 'Jul 28, 2026',
      time: '9:00 AM - 12:00 PM',
      venue: 'Auditorium',
      description: 'Welcome new members to the club.',
      status: 'completed',
      category: 'social',
      icon: '🎉'
    },
    {
      id: 6,
      title: 'Guest Lecture: AI & ML',
      date: 'Sep 10, 2026',
      time: '3:00 PM - 5:00 PM',
      venue: 'Lecture Hall 2',
      description: 'Guest lecture on Artificial Intelligence.',
      status: 'upcoming',
      category: 'academic',
      icon: '🤖'
    },
    {
      id: 7,
      title: 'Dance Competition',
      date: 'Aug 10, 2026',
      time: '6:00 PM - 9:00 PM',
      venue: 'Auditorium',
      description: 'Inter-club dance competition.',
      status: 'cancelled',
      category: 'cultural',
      icon: '💃'
    },
    {
      id: 8,
      title: 'Coding Hackathon',
      date: 'Sep 15, 2026',
      time: '9:00 AM - 9:00 PM',
      venue: 'Computer Lab',
      description: '24-hour coding hackathon.',
      status: 'upcoming',
      category: 'tech',
      icon: '⌨️'
    }
  ]);

  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState(null);

  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    time: '',
    venue: '',
    description: '',
    status: 'upcoming',
    category: 'tech'
  });

  const categories = ['all', ...new Set(events.map(event => event.category))];

  const filteredEvents = events.filter(event => {
    const statusMatch = statusFilter === 'all' || event.status === statusFilter;
    const categoryMatch = categoryFilter === 'all' || event.category === categoryFilter;
    const searchMatch = searchTerm === '' ||
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase());
    return statusMatch && categoryMatch && searchMatch;
  });

  const totalEvents = events.length;
  const upcomingCount = events.filter(e => e.status === 'upcoming').length;
  const ongoingCount = events.filter(e => e.status === 'ongoing').length;
  const completedCount = events.filter(e => e.status === 'completed').length;

  const deleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(events.filter(event => event.id !== id));
    }
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    const newEventData = {
      id: events.length + 1,
      ...newEvent,
      icon: '📌'
    };
    setEvents([...events, newEventData]);
    setShowForm(false);
    setNewEvent({
      title: '',
      date: '',
      time: '',
      venue: '',
      description: '',
      status: 'upcoming',
      category: 'tech'
    });
  };

  const handleLogin = () => {
    setUser({ name: 'Admin', role: 'admin' });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="main-layout">
      <Sidebar setCurrentPage={setCurrentPage} />
      <div className="content-area">
        <div className="event-page">
          {/* Header */}
          <div className="event-header">
            <div className="event-header-left">
              <h2>Events</h2>
              <p>Manage all your club events in one place.</p>
            </div>
            {user?.role === 'admin' ? (
              <button className="create-btn" onClick={() => setShowForm(true)}>
                <i className="fas fa-plus"></i> Create New Event
              </button>
            ) : user ? (
              <button className="create-btn disabled" disabled>
                <i className="fas fa-lock"></i> Only Admin Can Create
              </button>
            ) : (
              <button className="create-btn disabled" onClick={handleLogin}>
                <i className="fas fa-lock"></i> Login to Create
              </button>
            )}
          </div>

          {/* Login/Logout Buttons */}
          <div style={{ marginBottom: '20px' }}>
            {user ? (
              <button onClick={handleLogout} className="topbar-btn">Logout</button>
            ) : (
              <button onClick={handleLogin} className="topbar-btn">Login as Admin</button>
            )}
          </div>

          {/* Create Event Form */}
          {showForm && (
            <div className="form-overlay">
              <div className="form-modal">
                <div className="form-header">
                  <h2>Create New Event</h2>
                  <button className="form-close" onClick={() => setShowForm(false)}>✕</button>
                </div>
                <form onSubmit={handleAddEvent}>
                  <div className="form-group">
                    <label>Event Title</label>
                    <input
                      type="text"
                      placeholder="Enter event title"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Date</label>
                      <input
                        type="date"
                        value={newEvent.date}
                        onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Time</label>
                      <input
                        type="text"
                        placeholder="10:00 AM - 1:00 PM"
                        value={newEvent.time}
                        onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Venue</label>
                    <input
                      type="text"
                      placeholder="Enter venue"
                      value={newEvent.venue}
                      onChange={(e) => setNewEvent({...newEvent, venue: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      placeholder="Enter event description"
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Status</label>
                      <select
                        value={newEvent.status}
                        onChange={(e) => setNewEvent({...newEvent, status: e.target.value})}
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <select
                        value={newEvent.category}
                        onChange={(e) => setNewEvent({...newEvent, category: e.target.value})}
                      >
                        <option value="tech">Tech</option>
                        <option value="cultural">Cultural</option>
                        <option value="sports">Sports</option>
                        <option value="workshop">Workshop</option>
                        <option value="social">Social</option>
                        <option value="academic">Academic</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="button" className="btn-cancel" onClick={() => setShowForm(false)}>Cancel</button>
                    <button type="submit" className="btn-submit">Create Event</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Search */}
          <div className="search-section">
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="Search events by title, category, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <span className="search-results">{filteredEvents.length} events found</span>
          </div>

          {/* Stats */}
          <div className="event-stats">
            <div className="stat-card">
              <span className="stat-number">{totalEvents}</span>
              <span className="stat-label">Total Events</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{upcomingCount}</span>
              <span className="stat-label">Upcoming</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{ongoingCount}</span>
              <span className="stat-label">Ongoing</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{completedCount}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>

          {/* Filters */}
          <div className="filters-section">
            <div className="filter-group">
              <label>Status:</label>
              <div className="filter-buttons">
                <button className={`filter-btn ${statusFilter === 'all' ? 'active' : ''}`} onClick={() => setStatusFilter('all')}>All</button>
                <button className={`filter-btn ${statusFilter === 'upcoming' ? 'active' : ''}`} onClick={() => setStatusFilter('upcoming')}>Upcoming</button>
                <button className={`filter-btn ${statusFilter === 'ongoing' ? 'active' : ''}`} onClick={() => setStatusFilter('ongoing')}>Ongoing</button>
                <button className={`filter-btn ${statusFilter === 'completed' ? 'active' : ''}`} onClick={() => setStatusFilter('completed')}>Completed</button>
                <button className={`filter-btn ${statusFilter === 'cancelled' ? 'active' : ''}`} onClick={() => setStatusFilter('cancelled')}>Cancelled</button>
              </div>
            </div>
            <div className="filter-group">
              <label>Category:</label>
              <div className="filter-buttons">
                <button className={`filter-btn ${categoryFilter === 'all' ? 'active' : ''}`} onClick={() => setCategoryFilter('all')}>All Categories</button>
                {categories.map((category) => (
                  category !== 'all' && (
                    <button key={category} className={`filter-btn ${categoryFilter === category ? 'active' : ''}`} onClick={() => setCategoryFilter(category)}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </button>
                  )
                ))}
              </div>
            </div>
          </div>

          {/* Events Grid */}
          {filteredEvents.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📭</span>
              <h3>No Events Found</h3>
              <p>Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="events-grid">
              {filteredEvents.map((event) => (
                <div key={event.id} className={`event-card category-${event.category}`}>
                  <div className="event-body">
                    <div className="event-top">
                      <span className="event-icon">{event.icon}</span>
                      <span className={`event-status-badge ${event.status}`}>
                        {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                      </span>
                    </div>
                    <h3>{event.title}</h3>
                    <p className="event-desc">{event.description}</p>
                    <span className="event-category-tag">
                      {event.category.charAt(0).toUpperCase() + event.category.slice(1)}
                    </span>
                    <div className="event-meta">
                      <span className="meta-item"><i className="fa-regular fa-calendar"></i> {event.date}</span>
                      <span className="meta-item"><i className="fa-regular fa-clock"></i> {event.time}</span>
                      <span className="meta-item"><i className="fa-solid fa-location-dot"></i> {event.venue}</span>
                    </div>
                    <div className="event-footer">
                      <span style={{ fontSize: '12px', color: '#94a3b8' }}>ID: EV-{String(event.id).padStart(3, '0')}</span>
                      {user?.role === 'admin' && (
                        <button className="delete-btn" onClick={() => deleteEvent(event.id)}>
                          <i className="fa-regular fa-trash-can"></i> Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventPage;