
import {initScale, resetScale} from './scale.js';
import {initEffects, resetEffects} from './effects.js';
import {sendData} from './api.js';
import {showSuccessMessage, showErrorMessage} from './messages.js';
import {isEscPressed} from './utils.js';

const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const HASHTAG_MAX_COUNT = 5;
const COMMENT_MAX_LENGTH = 140;

const uploadFormElement = document.querySelector('.img-upload__form');
const fileInputElement = uploadFormElement.querySelector('.img-upload__input');
const uploadOverlayElement = uploadFormElement.querySelector('.img-upload__overlay');
const cancelButtonElement = uploadFormElement.querySelector('.img-upload__cancel');
const hashtagsInputElement = uploadFormElement.querySelector('.text__hashtags');
const commentTextareaElement = uploadFormElement.querySelector('.text__description');
const submitButtonElement = uploadFormElement.querySelector('.img-upload__submit');
const previewImageElement = uploadFormElement.querySelector('.img-upload__preview img');
const effectPreviewsElements = uploadFormElement.querySelectorAll('.effects__preview');

// Запоминаем адрес изображения-заглушки, чтобы возвращать его при сбросе
const defaultPreviewSrc = previewImageElement.src;

let pristine = null;
let onUploadKeydown;

const getHashtags = (value) => value.trim().toLowerCase().split(/\s+/).filter((tag) => tag.length > 0);

const validateHashtagsFormat = (value) => {
  const hashtags = value.trim().split(/\s+/).filter((tag) => tag.length > 0);
  return hashtags.every((tag) => HASHTAG_REGEXP.test(tag));
};

const validateHashtagsCount = (value) => getHashtags(value).length <= HASHTAG_MAX_COUNT;

const validateHashtagsUnique = (value) => {
  const hashtags = getHashtags(value);
  return new Set(hashtags).size === hashtags.length;
};

const validateCommentLength = (value) => value.length <= COMMENT_MAX_LENGTH;

// Подставляет выбранный файл в основное превью и в превью эффектов
const setPreviewImage = (file) => {
  const objectUrl = URL.createObjectURL(file);
  previewImageElement.src = objectUrl;
  effectPreviewsElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url("${objectUrl}")`;
  });
};

// Возвращает превью к изображению-заглушке
const resetPreview = () => {
  previewImageElement.src = defaultPreviewSrc;
  effectPreviewsElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

// При любом сбросе формы возвращает масштаб, эффекты, превью и валидацию в исходное состояние
const onFormReset = () => {
  resetScale();
  resetEffects();
  resetPreview();
  pristine.reset();
};

const closeUploadForm = () => {
  uploadOverlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onUploadKeydown);
  uploadFormElement.reset();
};

const openUploadForm = () => {
  uploadOverlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onUploadKeydown);
};

const onFileInputChange = () => {
  const file = fileInputElement.files[0];
  if (!file) {
    return;
  }
  setPreviewImage(file);
  openUploadForm();
};

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = 'Публикую...';
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = 'Опубликовать';
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  blockSubmitButton();
  sendData(
    new FormData(uploadFormElement),
    () => {
      unblockSubmitButton();
      closeUploadForm();
      showSuccessMessage();
    },
    () => {
      unblockSubmitButton();
      showErrorMessage();
    }
  );
};

const initUploadForm = () => {
  onUploadKeydown = (evt) => {
    if (isEscPressed(evt) && !uploadOverlayElement.classList.contains('hidden')) {
      const isTextFieldFocused = document.activeElement === hashtagsInputElement || document.activeElement === commentTextareaElement;
      if (!isTextFieldFocused) {
        evt.preventDefault();
        closeUploadForm();
      }
    }
  };

  pristine = new Pristine(uploadFormElement, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__error'
  }, true);

  pristine.addValidator(hashtagsInputElement, validateHashtagsFormat, 'Хэш-тег начинается с #, содержит только буквы и цифры, длина от 2 до 20 символов');
  pristine.addValidator(hashtagsInputElement, validateHashtagsCount, 'Нельзя указать больше пяти хэш-тегов');
  pristine.addValidator(hashtagsInputElement, validateHashtagsUnique, 'Хэш-теги не должны повторяться');
  pristine.addValidator(commentTextareaElement, validateCommentLength, 'Длина комментария не больше 140 символов');

  initScale();
  initEffects();

  fileInputElement.addEventListener('change', onFileInputChange);
  cancelButtonElement.addEventListener('click', closeUploadForm);
  uploadFormElement.addEventListener('submit', onFormSubmit);
  uploadFormElement.addEventListener('reset', onFormReset);
};

export {initUploadForm};
