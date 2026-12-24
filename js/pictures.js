import {showBigPicture} from './big-picture.js';

const RENDER_DELAY = 500;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const RANDOM_PHOTOS_COUNT = 10;

const picturesContainerElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');
const imageFiltersElement = document.querySelector('.img-filters');
const imageFiltersFormElement = imageFiltersElement.querySelector('.img-filters__form');
const imageFilterButtonsElements = imageFiltersFormElement.querySelectorAll('.img-filters__button');

let photos = [];
let discussedPhotos = [];
let currentFilter = Filter.DEFAULT;
let debounceTimeout;

// Сравнение по убыванию количества комментариев
const compareComments = (photoA, photoB) => photoB.comments.length - photoA.comments.length;

// Возвращает массив из 10 случайных неповторяющихся фотографий
const getRandomPhotos = () => {
  const shuffledPhotos = photos.slice().sort(() => Math.random() - 0.5);
  return shuffledPhotos.slice(0, RANDOM_PHOTOS_COUNT);
};

// Возвращает отфильтрованный массив для текущего фильтра
const getFilteredPhotos = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return getRandomPhotos();
    case Filter.DISCUSSED:
      return discussedPhotos;
    default:
      return photos.slice();
  }
};

const createPictureElement = (photo) => {
  const pictureElement = pictureTemplateElement.cloneNode(true);
  const pictureImageElement = pictureElement.querySelector('.picture__img');

  pictureImageElement.src = photo.url;
  pictureImageElement.alt = photo.description;
  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    showBigPicture(photo);
  });

  return pictureElement;
};

const removePictures = () => {
  picturesContainerElement.querySelectorAll('.picture').forEach((pictureElement) => pictureElement.remove());
};

const renderPictures = () => {
  removePictures();

  const fragment = document.createDocumentFragment();
  getFilteredPhotos().forEach((photo) => {
    fragment.append(createPictureElement(photo));
  });
  picturesContainerElement.append(fragment);
};

// Debounce: откладывает перерисовку на RENDER_DELAY мс,
// сбрасывая таймер при каждом новом клике
const onFilterClick = (evt) => {
  if (!evt.target.classList.contains('img-filters__button')) {
    return;
  }

  if (currentFilter === evt.target.id) {
    return;
  }

  currentFilter = evt.target.id;

  // Переключаем активный класс у кнопок
  imageFilterButtonsElements.forEach((buttonElement) => {
    buttonElement.classList.toggle('img-filters__button--active', buttonElement.id === currentFilter);
  });

  clearTimeout(debounceTimeout);
  debounceTimeout = setTimeout(renderPictures, RENDER_DELAY);
};

// Заполняет внутренний массив и отрисовывает миниатюры
const initPictures = (loadedPhotos) => {
  photos = loadedPhotos;
  discussedPhotos = photos.slice().sort(compareComments);
  renderPictures();
  imageFiltersElement.classList.remove('img-filters--inactive');
  imageFiltersFormElement.addEventListener('click', onFilterClick);
};

export {initPictures};
