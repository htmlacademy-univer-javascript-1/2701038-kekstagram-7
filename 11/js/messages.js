// Показывает сообщение из шаблона #success или #error
const showMessage = (type) => {
  const template = document.querySelector(`#${type}`);
  const messageElement = template.content.querySelector(`.${type}`).cloneNode(true);
  const button = messageElement.querySelector(`.${type}__button`);

  function onKeydown(evt) {
    if (evt.key === 'Escape') {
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

  button.addEventListener('click', closeMessage);
  messageElement.addEventListener('click', onOutsideClick);
  document.addEventListener('keydown', onKeydown, true);

  document.body.append(messageElement);
};

const showSuccessMessage = () => showMessage('success');
const showErrorMessage = () => showMessage('error');

// Сообщение об ошибке загрузки данных (дизайн свой, по ТЗ 4.2)
const showLoadErrorMessage = () => {
  const errorBlock = document.createElement('div');
  errorBlock.style.cssText = 'position:fixed;top:0;left:0;right:0;padding:20px;background:#c0392b;color:#fff;text-align:center;font-size:18px;z-index:100;';
  errorBlock.textContent = 'Не удалось загрузить фотографии. Обновите страницу или попробуйте позже.';
  document.body.append(errorBlock);
};

export {showSuccessMessage, showErrorMessage, showLoadErrorMessage};
