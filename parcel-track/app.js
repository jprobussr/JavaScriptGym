const trackingForm = document.getElementById('tracking-form');
const trackingInput = document.getElementById('tracking-number');
const trackingMessage = document.getElementById('tracking-message');
const trackingButton = document.querySelector('.tracking-form__button');

const packages = [
  {
    trackingNumber: 'PT1001',
    status: 'Delivered',
    location: 'Murray, KY',
    estimatedDelivery: 'Delivered',
  },
  {
    trackingNumber: 'PT1002',
    status: 'Out for delivery',
    location: 'Murray, KY',
    estimatedDelivery: 'Today',
  },
  {
    trackingNumber: 'PT1003',
    status: 'In transit',
    location: 'Nashville, TN',
    estimatedDelivery: 'Tomorrow',
  },
];

const trackPackage = (trackingNumber) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const foundPackage = packages.find((packageItem) => {
        return packageItem.trackingNumber === trackingNumber;
      });

      if (foundPackage) {
        resolve(foundPackage);
      } else {
        reject(new Error('Tracking number not found. Please try again.'));
      }
    }, 2000);
  });
};

const handleTrackingSubmit = (event) => {
  event.preventDefault();
  const trackingNumber = trackingInput.value.trim().toUpperCase();

  trackingMessage.textContent = 'Searching for your package...';
  trackingMessage.className =
    'tracking-result__message tracking-result__message--pending';
  trackingButton.disabled = true;

  trackPackage(trackingNumber)
    .then((packageData) => {
      trackingMessage.textContent = `Package found: ${packageData.status} — ${packageData.location} — Estimated delivery: ${packageData.estimatedDelivery}`;
      trackingMessage.className =
        'tracking-result__message tracking-result__message--success';
    })
    .catch((error) => {
      trackingMessage.textContent = error.message;
      trackingMessage.className =
        'tracking-result__message tracking-result__message--error';
    });
};

trackingForm.addEventListener('submit', handleTrackingSubmit);
