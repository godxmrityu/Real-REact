import React from 'react';

function BottomCTA() {
  const handleGetStarted = () => {
    window.location.href = '/signup';
  };

  return (
    <section className="bottom-cta">
      <div className="bottom-cta-content" data-aos="zoom-in" data-aos-duration="800">
        <h2>Ready to lead your club?</h2>
        <p>Empower your club leaders with the right tools. Start managing your club efficiently today.</p>
        <button className="btn" onClick={handleGetStarted}>Get Started Now</button>
      </div>
    </section>
  );
}

export default BottomCTA;