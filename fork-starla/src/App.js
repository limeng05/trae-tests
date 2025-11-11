import './App.css';
import { FaStar, FaCommentDots, FaMicrophone, FaEnvelope } from 'react-icons/fa';

function App() {
  return (
    <div className="starla-container">
      {/* Header */}
      <header className="starla-header">
        <div className="logo">
          <FaStar className="star-icon" />
          <span>Starla</span>
        </div>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Section 1: Ask Me Anything */}
        <section className="section ask-anything">
          <div className="section-number">01</div>
          <h2 className="section-title">***** The universe is listening. Ask away *****</h2>
          <p className="section-description">
            Whatever's on your mind, just ask. Starla can answer any of your questions and provide you with
            guidance based on your unique astrological blueprint.
          </p>
          <div className="iphone-mockup">
            <div className="iphone-status-bar">
              <div className="status-left">9:41 AM</div>
              <div className="status-right">📶 🔋 100%</div>
            </div>
            <div className="chat-interface">
              <div className="chat-message user-message">
                <div className="message-content">Hey Starla, how’s my day looking based on my zodiac?</div>
              </div>
              <div className="chat-message starla-message">
                <div className="starla-icon">🌟</div>
                <div className="message-content">
                  Hey! 🌟 Based on today’s star alignment, positive energy is flowing your way, especially in
                  creativity. This is the perfect time to pursue a project you've been putting off! 🚀✨
                </div>
              </div>
              <div className="chat-message user-message">
                <div className="message-content">What about my love life?</div>
              </div>
              <div className="chat-message starla-message">
                <div className="starla-icon">🌟</div>
                <div className="message-content">
                  Venus is currently in a position that supports communication in relationships. Try being more open
                  with your partner or someone you're interested in. A heartfelt conversation could take your
                  relationship to the next level!
                </div>
              </div>
            </div>
            <div className="chat-input">
              <input type="text" placeholder="Type your question..." />
              <button>Send</button>
            </div>
          </div>
        </section>

        {/* Section 2: Hear the Stars Speak */}
        <section className="section hear-stars">
          <div className="section-number">02</div>
          <h2 className="section-title">***** Hear the stars speak *****</h2>
          <p className="section-description">
            No typing, no waiting. Just talk, and let Starla's voice bring the universe to you. Your cosmic
            guidance comes through natural conversation - as easy as chatting with the stars themselves.
          </p>
          <div className="iphone-mockup">
            <div className="iphone-status-bar">
              <div className="status-left">9:41 AM</div>
              <div className="status-right">📶 🔋 100%</div>
            </div>
            <div className="voice-interface">
              <div className="voice-header">
                <FaMicrophone className="microphone-icon" />
              </div>
              <div className="voice-flower">
                {/* Flower animation */}
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
              </div>
              <div className="voice-text">
                <p>Listening...</p>
              </div>
              <div className="voice-footer">
                <button className="voice-button">Hold to Talk</button>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Cosmic Connections */}
        <section className="section cosmic-connections">
          <div className="section-number">03</div>
          <h2 className="section-title">***** Cosmic connections, reimagined *****</h2>
          <p className="section-description">
            Align your stars, compare charts, and see what fate has in store! Enter your friend's birth details
            to reveal your cosmic compatibility score and discover if you're destined for friendship or romance.
          </p>
          <div className="iphone-mockup">
            <div className="iphone-status-bar">
              <div className="status-left">9:41 AM</div>
              <div className="status-right">📶 🔋 100%</div>
            </div>
            <div className="message-interface">
              <div className="message-header">
                <h3>Messages</h3>
              </div>
              <div className="message-tabs">
                <button className="active">Connections</button>
                <button>Requests</button>
              </div>
              <div className="message-cards">
                <div className="message-card">
                  <div className="card-avatar">👤</div>
                  <div className="card-content">
                    <div className="card-name">Sarah</div>
                    <div className="card-compatibility">95% Compatible</div>
                    <div className="card-message">Hey! Want to check our cosmic connection?</div>
                  </div>
                  <div className="card-time">10:30 AM</div>
                </div>
                <div className="message-card">
                  <div className="card-avatar">👤</div>
                  <div className="card-content">
                    <div className="card-name">Mike</div>
                    <div className="card-compatibility">82% Compatible</div>
                    <div className="card-message">Our stars are aligned today!</div>
                  </div>
                  <div className="card-time">9:15 AM</div>
                </div>
                <div className="message-card">
                  <div className="card-avatar">👤</div>
                  <div className="card-content">
                    <div className="card-name">Emma</div>
                    <div className="card-compatibility">78% Compatible</div>
                    <div className="card-message">Let's see what the stars say about us</div>
                  </div>
                  <div className="card-time">Yesterday</div>
                </div>
              </div>
              <div className="message-footer">
                <button className="add-connection">+ Add Connection</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="starla-footer">
        <div className="footer-content">
          <div className="footer-logo">
            <FaStar className="star-icon" />
            <span>Starla</span>
          </div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact</a>
          </div>
          <div className="copyright">
            <p>© 2025 Starla. All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
