import {isEscPressed} from './utils.js';

// Показывает сообщение из шаблона #success или #error
const showMessage = (type) => {
  const templateElement = document.querySelector(`#${type}`);
  const messageElement = templateElement.content.querySelector(`.${type}`).cloneNode(true);
  const buttonElement = messageElement.querySelector(`.${type}__button`);

  function onKeydown(evt) {
    if (isEscPressed(evt)) {
      evt.stopPropagation();
      closeMessage();
    }
  }

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onKeydown, true);
  }

  const onOutsideClick = (evt) => {
    if (!evt.target.closest(`.${type}__inner`)) {
      closeMessage();
    }
  };

  buttonElement.addEventListener('click', closeMessage);
  messageElement.addEventListener('click', onOutsideClick);
  document.addEventListener('keydown', onKeydown, true);

  document.body.append(messageElement);
};

const showSuccessMessage = () => showMessage('success');
const showErrorMessage = () => showMessage('error');

// Сообщение об ошибке загрузки данных (дизайн свой, по ТЗ 4.2)
const showLoadErrorMessage = () => {
  const errorBlockElement = document.createElement('div');
  errorBlockElement.classList.add('data-error');
  errorBlockElement.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:20px;background:#c0392b;color:#fff;text-align:center;font-size:18px;z-index:100;';
  errorBlockElement.textContent = 'Не удалось загрузить фотографии. Обновите страницу или попробуйте позже.';
  document.body.append(errorBlockElement);
};

export {showSuccessMessage, showErrorMessage, showLoadErrorMessage};
