// Наборы данных для генерации

const DESCRIPTIONS = [
  'Закат на побережье',
  'Утренний кофе и круассан',
  'Прогулка по старому городу',
  'Кот спит на подоконнике',
  'Горы в тумане',
  'Первый снег в этом году',
  'Уличный музыкант в переходе',
  'Велопрогулка в парке',
  'Домашняя пицца на ужин',
  'Ночной город с крыши'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const NAMES = ['Артём', 'Мария', 'Иван', 'Ольга', 'Дмитрий', 'Анна', 'Сергей', 'Ксения'];

// Вспомогательные функции

// Случайное целое число от min до max включительно
const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Случайный элемент массива
const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

// Генерация комментариев

// Общий счётчик, чтобы id комментариев не повторялись ВО ВСЕХ фотографиях
let lastCommentId = 0;

// Текст комментария: одно или два случайных предложения
const createMessage = () => {
  const firstSentence = getRandomArrayElement(MESSAGES);
  const needSecondSentence = getRandomInteger(0, 1) === 1;
  return needSecondSentence ? `${firstSentence} ${getRandomArrayElement(MESSAGES)}` : firstSentence;
};

const createComment = () => {
  lastCommentId += 1;
  return {
    id: lastCommentId,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: createMessage(),
    name: getRandomArrayElement(NAMES)
  };
};

// Случайное количество комментариев от 0 до 30
const createComments = () => {
  const comments = [];
  const commentsCount = getRandomInteger(0, 30);
  for (let i = 0; i < commentsCount; i += 1) {
    comments.push(createComment());
  }
  return comments;
};

// Генерация одной фотографии
const createPhoto = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(15, 200),
  comments: createComments()
});

// Генерация массива из 25 фотографий
const createPhotos = () => {
  const photoList = [];
  for (let id = 1; id <= 25; id += 1) {
    photoList.push(createPhoto(id));
  }
  return photoList;
};

const photos = createPhotos();

// eslint-disable-next-line no-console
console.log(photos);
