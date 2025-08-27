import { useState } from 'react';
import ProfileCard from './Components/ProfileCard';

import './App.css';

function App() {
  const [showProfile, setShowProfile] = useState(true);
  const [showImage, setShowImage] = useState(false);
  const [profileAnimation, setProfileAnimation] = useState(false);
  const [imageAnimation, setImageAnimation] = useState(false);

  const toggleProfile = () => {
    setProfileAnimation(!showProfile ? 'fade-in' : 'fade-out');
    setTimeout(() => setShowProfile(!showProfile), 500);
  };

  const toggleImage = () => {
    setImageAnimation(!showImage ? 'fade-in' : 'fade-out');
    setTimeout(() => setShowImage(!showImage), 500);
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      {/* Animated Text */}
      <h1 className="animated-text">Hello! I am Prof. Dineshnath G.</h1>

      {/* Toggle Buttons */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={toggleProfile}
          style={{
            margin: '10px',
            padding: '10px',
            backgroundColor: '#007BFF',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Toggle Profile
        </button>
        <button
          onClick={toggleImage}
          style={{
            margin: '10px',
            padding: '10px',
            backgroundColor: '#28A745',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Toggle Image
        </button>
      </div>

      {/* Conditional Rendering with Animation */}
      {showProfile && (
        <div className={profileAnimation}>
          <ProfileCard />
        </div>
      )}
      {showImage && (
        <div className={imageAnimation} style={{ marginTop: '20px' }}>
          <img
            src="https://www.kluniversity.in/fphotos/7633.jpg"
            alt="Prof. Dineshnath G."
            style={{
              maxWidth: '100%',
              height: 'auto',
              border: '2px solid #ccc',
              borderRadius: '8px',
            }}
          />
        </div>
      )}
    </div>
  );
}

export default App;