const menu = [
  { name: 'Pizza', price: 12.99, available: true },
  { name: 'Chicken Sandwich', price: 7.99, available: false },
  { name: 'French Fries', price: 3.99, available: true },
  { name: 'Steak', price: 19.99, available: false },
  { name: 'Cheeseburger', price: 8.99, available: true },
];

const restaurantName = 'JavaScript Grill';
const customerOrder = 'Pizza';

const selectedItem = menu.find((item) => {
  return item.name === customerOrder;
});

console.log(`Welcome to the ${restaurantName}.`);
console.log('Order Received!');
console.log('Preparing your order...');

const orderPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (!selectedItem) {
      reject(new Error('This item is not on our menu.'));
      return;
    }
    if (selectedItem.available === false) {
      reject(new Error(`${selectedItem.name} is currently unavailable.`));
      return;
    }

    resolve(`${selectedItem.name} is ready.`);
  }, 3000);
});

orderPromise
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error(error.message);
  });

console.log('The restaurant is accepting orders.');
