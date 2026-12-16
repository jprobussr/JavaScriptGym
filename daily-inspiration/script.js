const mindsetMessages = [
  'You have power over your mind, not outside events.',
  'The happiness of your life depends upon the quality of your thoughts.',
  'The soul becomes dyed with the color of its thoughts.',
  'Our life is what our thoughts make it.',
  'Very little is needed to make a happy life.',
];

const actionMessages = [
  'Waste no more time arguing what a good man should be. Be one.',
  'Do every act of your life as though it were your last.',
  'Concentrate every minute on doing what is in front of you.',
  'Do what is right. The rest does not matter.',
  'What stands in the way becomes the way.',
];

const encouragementMessages = [
  'The impediment to action advances action.',
  'You can endure whatever nature has made endurable.',
  'When you arise in the morning, think of what a privilege it is to be alive.',
  'Do not be discouraged by setbacks. Return to your principles.',
  'Look within. Within is the fountain of good.',
];

const getRandomMessage = (messages) => {
  const randomIndex = Math.floor(Math.random() * messages.length);
  return messages[randomIndex];
};

const generateInspiration = () => {
  const mindset = getRandomMessage(mindsetMessages);
  const action = getRandomMessage(actionMessages);
  const encouragement = getRandomMessage(encouragementMessages);

  return `
========================================
        DAILY STOIC INSPIRATION
========================================

Mindset: ${mindset}

Action: ${action}

Encouragement: ${encouragement}

Inspired by Marcus Aurelius
========================================
`;
};


const dailyInspiration = generateInspiration();

console.log(dailyInspiration);