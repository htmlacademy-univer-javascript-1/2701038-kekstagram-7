// Случайное целое число от min до max включительно
const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Случайный элемент массива
const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

export {getRandomInteger, getRandomArrayElement};
