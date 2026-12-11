import {photos} from './data.js';
import {showBigPicture} from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

// Создаёт DOM-элемент миниатюры по данным одной фотографии
const createPictureElement = (photo) => {
  const pictureElement = pictureTemplate.cloneNode(true);

  pictureElement.querySelector('.picture__img').src = photo.url;
  pictureElement.querySelector('.picture__img').alt = photo.description;
  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    showBigPicture(photo);
  });

  return pictureElement;
};

// Отрисовывает все миниатюры в блок .pictures
const renderPictures = () => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createPictureElement(photo));
  });

  picturesContainer.append(fragment);
};

export {renderPictures};
