import {isEscPressed} from './utils.js';

const COMMENTS_PER_PORTION = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const shownCommentCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const totalCommentCountElement = bigPictureElement.querySelector('.social__comment-total-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const cancelButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

// Состояние текущего окна: комментарии открытой фотографии и сколько уже показано
let currentComments = [];
let shownCommentsCount = 0;
let onDocumentKeydown;

// Создаёт DOM-элемент одного комментария
const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = 35;
  avatarElement.height = 35;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;

  commentElement.append(avatarElement, textElement);

  return commentElement;
};

// Показывает очередную порцию из 5 комментариев и обновляет счётчик
const renderCommentsPortion = () => {
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_PER_PORTION);
  const commentsFragment = document.createDocumentFragment();

  nextComments.forEach((comment) => {
    commentsFragment.append(createCommentElement(comment));
  });
  socialCommentsElement.append(commentsFragment);

  shownCommentsCount += nextComments.length;
  shownCommentCountElement.textContent = shownCommentsCount;
  totalCommentCountElement.textContent = currentComments.length;

  // Все комментарии показаны — кнопка «Загрузить ещё» больше не нужна
  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  }
};

// Закрывает полноразмерное окно
const closeBigPicture = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

// Открывает окно и заполняет его данными конкретной фотографии
const showBigPicture = (photo) => {
  const isBigPictureHidden = bigPictureElement.classList.contains('hidden');
  bigPictureImageElement.src = photo.url;
  bigPictureImageElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  socialCaptionElement.textContent = photo.description;

  // Сброс состояния для новой фотографии
  currentComments = photo.comments;
  shownCommentsCount = 0;
  socialCommentsElement.innerHTML = '';

  commentsLoaderElement.classList.remove('hidden');

  renderCommentsPortion();

  if (isBigPictureHidden) {
    onDocumentKeydown = (evt) => {
      if (isEscPressed(evt)) {
        evt.preventDefault();
        closeBigPicture();
      }
    };
    document.addEventListener('keydown', onDocumentKeydown);
  }

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

cancelButtonElement.addEventListener('click', closeBigPicture);
commentsLoaderElement.addEventListener('click', renderCommentsPortion);

export {showBigPicture};
