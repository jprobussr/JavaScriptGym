const pianoKeys = document.querySelectorAll('.piano__key');

const keyboardMap = {
  a: 'key-c4',
  w: 'key-c-sharp4',
  s: 'key-d4',
  e: 'key-d-sharp4',
  d: 'key-e4',
  f: 'key-f4',
  t: 'key-f-sharp4',
  g: 'key-g4',
  y: 'key-g-sharp4',
  h: 'key-a4',
  u: 'key-a-sharp4',
  j: 'key-b4',
  k: 'key-c5',
};

const getPianoKey = (key) => {
  const pressedKey = key.toLowerCase();
  const pianoKeyId = keyboardMap[pressedKey];

  if (!pianoKeyId) {
    return null;
  }

  const pianoKey = document.getElementById(pianoKeyId);
  return pianoKey;
};

const activatePianoKey = (key) => {
  key.classList.add('piano__key--active');
};

const deactivatePianoKey = (key) => {
  key.classList.remove('piano__key--active');
};

const handleKeyDown = (event) => {
  if (event.repeat) {
    return;
  }

  const pianoKey = getPianoKey(event.key);

  if (!pianoKey) {
    return;
  }

  activatePianoKey(pianoKey);
};

const handleKeyUp = (event) => {
  const pianoKey = getPianoKey(event.key);

  if (!pianoKey) {
    return;
  }

  deactivatePianoKey(pianoKey);
};

const handleMouseDown = (event) => {
  const pianoKey = event.currentTarget;

  activatePianoKey(pianoKey);
};

const handleMouseUp = (event) => {
  const pianoKey = event.currentTarget;

  deactivatePianoKey(pianoKey);
};

const handleWindowBlur = () => {
  pianoKeys.forEach((key) => {
    deactivatePianoKey(key);
  });
};

document.addEventListener('keydown', handleKeyDown);
document.addEventListener('keyup', handleKeyUp);

pianoKeys.forEach((key) => {
  key.addEventListener('mousedown', handleMouseDown);
  key.addEventListener('mouseup', handleMouseUp);
  key.addEventListener('mouseleave', handleMouseUp);
});

window.addEventListener('blur', handleWindowBlur);
