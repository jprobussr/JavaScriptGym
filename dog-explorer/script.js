const breedSelect = document.getElementById('breed-select');
const generateButton = document.getElementById('generate-dog-btn');
const dogImage = document.getElementById('dog-image');
const dogPlaceholder = document.getElementById('dog-placeholder');
const dogStatus = document.getElementById('dog-status');

const API_BASE_URL = 'https://dog.ceo/api';
const RANDOM_DOG_URL = `${API_BASE_URL}/breeds/image/random`;
const BREED_LIST_URL = `${API_BASE_URL}/breeds/list/all`;

const fetchRandomDog = async () => {
  const response = await fetch(RANDOM_DOG_URL);
  if (!response.ok) {
    throw new Error('Unable to retrieve dog image.');
  }

  const data = await response.json();
  return data.message;
};

const fetchDogBreeds = async () => {
  const response = await fetch(BREED_LIST_URL);

  if (!response.ok) {
    throw new Error('Unable to retrieve dog breeds.');
  }

  const data = await response.json();

  const breeds = Object.keys(data.message);

  return breeds;
};

const fetchDogByBreed = async (breed) => {
  const url = `${API_BASE_URL}/breed/${breed}/images/random`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Unable to retrieve breed image.');
  }

  const data = await response.json();
  return data.message;
};

const renderDogImage = (imageUrl) => {
  dogImage.src = imageUrl;
  dogImage.hidden = false;
  dogPlaceholder.hidden = true;
};

const renderBreedOptions = (breeds) => {
  breeds.forEach((breed) => {
    const option = document.createElement('option');
    option.value = breed;
    option.textContent = breed;
    breedSelect.appendChild(option);
  });
};

const handleGenerateDog = async () => {
  const selectedBreed = breedSelect.value;

  generateButton.disabled = true;
  dogStatus.textContent = 'Fetching dog image...';
  dogStatus.className = 'dog-display__status dog-display__status--pending';

  try {
    let imageUrl;

    if (selectedBreed === 'random') {
      imageUrl = await fetchRandomDog();
    } else {
      imageUrl = await fetchDogByBreed(selectedBreed);
    }

    renderDogImage(imageUrl);
    dogStatus.textContent = 'Dog image successfully retrieved';
    dogStatus.className = 'dog-display__status dog-display__status--success';
  } catch (error) {
    console.error(error.message);
    dogStatus.textContent = 'Unable to retrieve dog image. Please try again.';
    dogStatus.className = 'dog-display__status dog-display__status--error';
  } finally {
    generateButton.disabled = false;
  }
};

const initializeApp = async () => {
  try {
    const breeds = await fetchDogBreeds();
    renderBreedOptions(breeds);
  } catch (error) {
    console.error(error.message);
    dogStatus.textContent = 'Unable to load dog breeds.';
    dogStatus.className = 'dog-display__status dog-display__status--error';
  }
};

generateButton.addEventListener('click', handleGenerateDog);

initializeApp();
