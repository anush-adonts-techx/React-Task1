// 4. Component Usage:

// In the main App.jsx file, import the ProfileCard component.
// Render at least three instances of the ProfileCard component.
// Each instance must be passed a unique set of props (e.g., different names, titles, and image URLs) to demonstrate the reusability of the component.

import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div className="app">
      <ProfileCard
        name="spongebob squarepants"
        title="Chef"
        imageUrl="https://ew.com/thmb/ZHoJudABX9awwFsSSg58GxIEHHM=/2000x0/filters:no_upscale():max_bytes(150000):strip_icc()/sponge-bob-2000-1f35adb9ec0146cf99179b8c3c3c85ac.jpg"
      />
      <ProfileCard
        name="Hayko Mko"
        title="Actor"
        imageUrl="https://gisher.me/340x191/images1/tv/kargin_serial.jpg"
      />
      <ProfileCard
        name="Donald Duck"
        title="Sergeant"
        imageUrl="https://pngimg.com/d/donald_duck_PNG21.png"
      />
    </div>
  );
}

export default App;