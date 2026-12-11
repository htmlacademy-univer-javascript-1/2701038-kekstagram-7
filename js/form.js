
import {initScale, resetScale} from './scale.js';
import {initEffects, resetEffects} from './effects.js';
import {sendData} from './api.js';
import {showSuccessMessage, showErrorMessage} from './messages.js';

const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;
const HASHTAG_MAX_COUNT = 5;
const COMMENT_MAX_LENGTH = 140;

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const commentTextarea = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

// Запоминаем адрес изображения-заглушки, чтобы возвращать его при сбросе
const defaultPreviewSrc = previewImage.src;

let pristine = null;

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
  previewImage.src = objectUrl;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url("${objectUrl}")`;
  });
};

// Возвращает превью к изображению-заглушке
const resetPreview = () => {
  previewImage.src = defaultPreviewSrc;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = '';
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
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
};

const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
};

const onUploadKeydown = (evt) => {
  if (evt.key === 'Escape' && !uploadOverlay.classList.contains('hidden')) {
    const isTextFieldFocused = document.activeElement === hashtagsInput || document.activeElement === commentTextarea;
    if (!isTextFieldFocused) {
      evt.preventDefault();
      closeUploadForm();
    }
  }
};

const onFileInputChange = () => {
  const file = fileInput.files[0];
  if (!file) {
    return;
  }
  setPreviewImage(file);
  openUploadForm();
};

const blockSubmitButton = () => {
  submitButton.disabled = true;
  submitButton.textContent = 'Публикую...';
};

const unblockSubmitButton = () => {
  submitButton.disabled = false;
  submitButton.textContent = 'Опубликовать';
};

const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  blockSubmitButton();
  sendData(
    new FormData(uploadForm),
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
  pristine = new Pristine(uploadForm, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__error'
  }, true);

  pristine.addValidator(hashtagsInput, validateHashtagsFormat, 'Хэш-тег начинается с #, содержит только буквы и цифры, длина от 2 до 20 символов');
  pristine.addValidator(hashtagsInput, validateHashtagsCount, 'Нельзя указать больше пяти хэш-тегов');
  pristine.addValidator(hashtagsInput, validateHashtagsUnique, 'Хэш-теги не должны повторяться');
  pristine.addValidator(commentTextarea, validateCommentLength, 'Длина комментария не больше 140 символов');

  initScale();
  initEffects();

  fileInput.addEventListener('change', onFileInputChange);
  cancelButton.addEventListener('click', closeUploadForm);
  uploadForm.addEventListener('submit', onFormSubmit);
  uploadForm.addEventListener('reset', onFormReset);
  document.addEventListener('keydown', onUploadKeydown);
};

export {initUploadForm};
