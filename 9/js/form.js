
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const HASHTAG_MAX_COUNT = 5;
const COMMENT_MAX_LENGTH = 140;

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const commentTextarea = uploadForm.querySelector('.text__description');

let pristine = null;

// Разбивает значение поля на хэш-теги в нижнем регистре
const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter((tag) => tag.length > 0);

// Каждый хэш-тег: начинается с #, только буквы и цифры, длина 2–20 символов
const validateHashtagsFormat = (value) => {
  const hashtags = value.trim().split(/\s+/).filter((tag) => tag.length > 0);
  return hashtags.every((tag) => HASHTAG_REGEXP.test(tag));
};

// Не больше пяти хэш-тегов
const validateHashtagsCount = (value) => getHashtags(value).length <= HASHTAG_MAX_COUNT;

// Хэш-теги не повторяются (регистр не учитывается)
const validateHashtagsUnique = (value) => {
  const hashtags = getHashtags(value);
  return new Set(hashtags).size === hashtags.length;
};

// Комментарий не длиннее 140 символов
const validateCommentLength = (value) => value.length <= COMMENT_MAX_LENGTH;

// Закрывает форму и сбрасывает все поля, включая поле выбора файла
const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
  pristine.reset();
};

// Открывает форму редактирования изображения
const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

// Esc закрывает форму, но не при фокусе в поле хэш-тегов или комментария
const onUploadKeydown = (evt) => {
  if (evt.key === 'Escape' && !uploadOverlay.classList.contains('hidden')) {
    const isTextFieldFocused = document.activeElement === hashtagsInput || document.activeElement === commentTextarea;
    if (!isTextFieldFocused) {
      evt.preventDefault();
      closeUploadForm();
    }
  }
};

// Показывает форму после выбора файла
const onFileInputChange = () => {
  if (fileInput.files.length > 0) {
    openUploadForm();
  }
};

// Блокирует отправку, если форма заполнена не по правилам
const onFormSubmit = (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
};

const initUploadForm = () => {
  pristine = new Pristine(uploadForm, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__error'
  }, true);

  pristine.addValidator(hashtagsInput, validateHashtagsFormat, 'Хэш-тег начинается с #, содержит только буквы и цифры, длина от 2 до 20 символов');
  pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Нельзя указать больше пяти хэш-тегов');
  pristine.addValidator(hashtagsInput, validateHashtagsUnique, 'Хэш-теги не должны повторяться');
  pristine.addValidator(commentTextarea, validateCommentLength, 'Длина комментария не больше 140 символов');

  fileInput.addEventListener('change', onFileInputChange);
  cancelButton.addEventListener('click', closeUploadForm);
  uploadForm.addEventListener('submit', onFormSubmit);
  document.addEventListener('keydown', onUploadKeydown);
};

export {initUploadForm};
