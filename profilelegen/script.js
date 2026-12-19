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

const handleGenerateProfile = async () => {
  try {
    const profile = await fetchRandomUser();
    console.log(profile);
  } catch (error) {
    console.error(error.message);
  }
};

handleGenerateProfile();
