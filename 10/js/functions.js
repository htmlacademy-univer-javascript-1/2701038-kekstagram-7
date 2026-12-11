/* eslint-disable no-unused-vars, no-console */

// 1. Функция для проверки длины строки
const checkStringLength = (string, maxLength) => string.length <= maxLength;

// 2. Функция для проверки, является ли строка палиндромом
const isPalindrome = (string) => {
  const normalizedString = string.replaceAll(' ', '').toLowerCase();
  const reversedString = normalizedString.split('').reverse().join('');

  return normalizedString === reversedString;
};

// 3. Функция для извлечения цифр из строки или числа
const extractDigits = (input) => {
  const stringInput = input.toString();
  let digitsString = '';

  for (let i = 0; i < stringInput.length; i++) {
    const char = stringInput[i];
    const parsedChar = parseInt(char, 10);

    if (!Number.isNaN(parsedChar)) {
      digitsString += parsedChar;
    }
  }

  if (digitsString === '') {
    return NaN;
  }

  return parseInt(digitsString, 10);
};

// Проверки функций
console.log(checkStringLength('проверяемая строка', 20)); // true
console.log(checkStringLength('проверяемая строка', 18)); // true
console.log(checkStringLength('проверяемая строка', 10)); // false

console.log(isPalindrome('топот')); // true
console.log(isPalindrome('ДовОд')); // true
console.log(isPalindrome('Кекс')); // false
console.log(isPalindrome('Лёша на полке клопа нашёл ')); // true

console.log(extractDigits('2023 год')); // 2023
console.log(extractDigits('ECMAScript 2022')); // 2022
console.log(extractDigits('1 кефир, 0.5 батона')); // 105
console.log(extractDigits('агент 007')); // 7
console.log(extractDigits('а я томат')); // NaN
console.log(extractDigits(2023)); // 2023
console.log(extractDigits(-1)); // 1
console.log(extractDigits(1.5)); // 15

// Переводит время из строки 'ЧЧ:ММ' в минуты от начала суток
const convertTimeToMinutes = (time) => {
  const parts = time.split(':');
  const hours = parseInt(parts[0], 10);
  const minutes = parseInt(parts[1], 10);
  return hours * 60 + minutes;
};

// Проверяет, укладывается ли встреча в рабочий день
const isMeetingInWorkday = (workStart, workEnd, meetingStart, duration) => {
  const workStartMinutes = convertTimeToMinutes(workStart);
  const workEndMinutes = convertTimeToMinutes(workEnd);
  const meetingStartMinutes = convertTimeToMinutes(meetingStart);
  const meetingEndMinutes = meetingStartMinutes + duration;

  return meetingStartMinutes >= workStartMinutes && meetingEndMinutes <= workEndMinutes;
};

// Проверки
console.log(isMeetingInWorkday('08:00', '17:30', '14:00', 90)); // true
console.log(isMeetingInWorkday('8:0', '10:0', '8:0', 120));     // true
console.log(isMeetingInWorkday('08:00', '14:30', '14:00', 90)); // false
console.log(isMeetingInWorkday('14:00', '17:30', '08:0', 90));  // false
console.log(isMeetingInWorkday('8:00', '17:30', '08:00', 900)); // false
