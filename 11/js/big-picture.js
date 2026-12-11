const COMMENTS_PER_PORTION = 5;

const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImage = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const socialCommentsElement = bigPictureElement.querySelector('.social__comments');
const socialCaptionElement = bigPictureElement.querySelector('.social__caption');
const commentCountElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const cancelButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

// Состояние текущего окна: комментарии открытой фотографии и сколько уже показано
let currentComments = [];
let shownCommentsCount = 0;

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

  nextComments.forEach((comment) => {
    socialCommentsElement.append(createCommentElement(comment));
  });

  shownCommentsCount += nextComments.length;
  commentCountElement.textContent = `${shownCommentsCount} из ${currentComments.length} комментариев`;

  // Все комментарии показаны — кнопка «Загрузить ещё» больше не нужна
  if (shownCommentsCount >= currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  }
};

// Закрывает полноразмерное окно
const closeBigPicture = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
};

// Закрывает окно по Esc, только если оно сейчас открыто
const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape' && !bigPictureElement.classList.contains('hidden')) {
    evt.preventDefault();
    closeBigPicture();
  }
};

// Открывает окно и заполняет его данными конкретной фотографии
const showBigPicture = (photo) => {
  bigPictureImage.src = photo.url;
  bigPictureImage.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  socialCaptionElement.textContent = photo.description;

  // Сброс состояния для новой фотографии
  currentComments = photo.comments;
  shownCommentsCount = 0;
  socialCommentsElement.innerHTML = '';

  commentCountElement.classList.remove('hidden');
  commentsLoaderElement.classList.remove('hidden');

  renderCommentsPortion();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

cancelButtonElement.addEventListener('click', closeBigPicture);
commentsLoaderElement.addEventListener('click', renderCommentsPortion);
document.addEventListener('keydown', onDocumentKeydown);

export {showBigPicture};
