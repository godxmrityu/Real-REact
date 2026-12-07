import React, { useState } from 'react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What is ClubPilot and who is it for?',
      answer: 'ClubPilot is a complete club management system designed for college clubs and organizations. It helps admins and club leaders manage members, events, tasks, and communications efficiently in one place.'
    },
    {
      question: 'Is ClubPilot free to use?',
      answer: 'Yes! ClubPilot is 100% free for all college clubs and student organizations. We believe in empowering student communities without any financial barriers.'
    },
    {
      question: 'How do I create an event on ClubPilot?',
      answer: 'Only Admin users can create events. Simply log in as Admin, go to the Events page, click on "Create New Event", fill in the event details (title, date, time, venue, description), and submit. The event will appear instantly on the events list.'
    },
    {
      question: 'What are the different user roles in ClubPilot?',
      answer: 'ClubPilot has three user roles: Admin (full access - can create, edit, delete events and manage everything), Club Leader (can view events but cannot create or delete), and Guest (can only view the landing page and events).'
    },
    {
      question: 'Can I delete an event after creating it?',
      answer: 'Yes, only Admin users can delete events. When you click the Delete button on any event card, a confirmation popup will appear. Click "OK" to confirm deletion, and the event will be permanently removed from the system.'
    },
    {
      question: 'How does the search and filter feature work?',
      answer: 'You can search events by title, category, or description using the search bar. Additionally, you can filter events by Status (All, Upcoming, Ongoing, Completed, Cancelled) and by Category (Tech, Cultural, Sports, Workshop, Social, Academic).'
    },
    {
      question: 'Can I switch between Light and Dark Mode?',
      answer: 'Yes! ClubPilot supports both Light and Dark Mode. You can toggle between them by clicking the 🌙 Dark or ☀️ Light button in the top navigation bar. Your preference will be applied instantly across the entire application.'
    },
    {
      question: 'How do I access the dashboard?',
      answer: 'Simply click on "Dashboard" in the sidebar navigation or click the "Launch Dashboard" button at the bottom of the sidebar. You will be taken to the main landing page which serves as your dashboard.'
    },
    {
      question: 'Is my data safe on ClubPilot?',
      answer: 'Yes, ClubPilot follows security best practices. User authentication is role-based, ensuring that only authorized users (Admins) can perform critical actions like creating or deleting events. Your data is stored securely.'
    },
    {
      question: 'Can I customize ClubPilot for my club?',
      answer: 'Absolutely! ClubPilot is designed to be flexible. You can customize the theme colors, add your club logo, manage events, members, and features according to your club\'s needs. Future updates will include more customization options.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <div className="faq-header">
          <h2 className="faq-title">Frequently Asked <span>Questions</span></h2>
          <p className="faq-subtitle">Everything you need to know about ClubPilot.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <span>{faq.question}</span>
                <span className="faq-arrow">{openIndex === index ? '▲' : '▼'}</span>
              </div>
              {openIndex === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;