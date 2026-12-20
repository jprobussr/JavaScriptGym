const profileImage = document.getElementById('profile-image');
const profileName = document.getElementById('profile-name');
const profileLocation = document.getElementById('profile-location');
const profileEmail = document.getElementById('profile-email');
const profilePhone = document.getElementById('profile-phone');
const generateButton = document.getElementById('generate-profile-btn');
const profileStatus = document.getElementById('profile-status');

const API_URL = 'https://randomuser.me/api/';

const fetchRandomUser = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Unable to retrieve user profile.');
  }
  const data = await response.json();
  const user = data.results[0];
  const fullName = `${user.name.first} ${user.name.last}`;
  const email = user.email;
  const phone = user.phone;
  const city = user.location.city;
  const country = user.location.country;
  const profileImage = user.picture.large;

  return { fullName, email, phone, city, country, profileImage };
};

const renderProfile = (profile) => {
  profileName.textContent = profile.fullName;
  profileLocation.textContent = `${profile.city}, ${profile.country}`;
  profileEmail.textContent = profile.email;
  profilePhone.textContent = profile.phone;
  profileImage.src = profile.profileImage;
  profileImage.alt = `Portrait of ${profile.fullName}`;
  profileImage.hidden = false;
};

const handleGenerateProfile = async () => {
  generateButton.disabled = true;
  profileStatus.textContent = 'Generating profile...';
  profileStatus.className =
    'profile-card__status profile-card__status--pending';

  try {
    const profile = await fetchRandomUser();
    renderProfile(profile);
    profileStatus.textContent = 'Profile generated successfully.';
    profileStatus.className = 'profile-card__status profile-card__status--success';
  } catch (error) {
    console.error(error.message);
    profileStatus.textContent = error.message;
    profileStatus.className = 'profile-card__status profile-card__status--error';
  } finally {
    generateButton.disabled = false;
  }
};

generateButton.addEventListener('click', handleGenerateProfile);

handleGenerateProfile();
