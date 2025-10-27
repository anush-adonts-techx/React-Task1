// 2. Component Creation:

// Create a reusable functional component named ProfileCard.
// This component must be defined in its own file (e.g., ProfileCard.jsx).

// 3. Props & Data:

// The ProfileCard component must accept three properties (props):
// - name (string)
// - title (string)
// - imageUrl (string)

import "./ProfileCard.css";

function ProfileCard({ name, title, imageUrl }) {
  return (
    <div className="profile-card">
      <img src={imageUrl} alt={`${name}'s profile`} className="profile-image" />
      <h1 className="profile-name">{name}</h1>
      <p className="profile-title">{title}</p>
    </div>
  );
}

export default ProfileCard;