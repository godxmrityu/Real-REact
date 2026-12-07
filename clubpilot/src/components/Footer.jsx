import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">ClubPilot</div>
            <p>Empowering college clubs to manage, grow, and thrive.</p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-links-col">
              <h4>Quick Links</h4>
              <a href="/">Home</a>
              <a href="/#features">Features</a>
              <a href="/#about">About</a>
              <a href="/pricing">Pricing</a>
            </div>

            <div className="footer-links-col">
              <h4>Support</h4>
              <a href="/contact">Contact</a>
              <a href="/help">Help Center</a>
              <a href="/docs">Documentation</a>
              <a href="/community">Community</a>
            </div>

            <div className="footer-links-col">
              <h4>Resources</h4>
              <a href="/faq">FAQs</a>
              <a href="/blog">Blog</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            <a href="#" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="#" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
            <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
          </div>
          <div className="footer-copy">© 2026 ClubPilot. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;