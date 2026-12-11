const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

// Загрузка фотографий с сервера
const loadData = (onSuccess, onFail) => {
  fetch(`${BASE_URL}/data`)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось загрузить данные');
      }
      return response.json();
    })
    .then((photos) => onSuccess(photos))
    .catch(() => onFail());
};

// Отправка данных формы на сервер
const sendData = (body, onSuccess, onFail) => {
  fetch(BASE_URL, {
    method: 'POST',
    body,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error('Не удалось отправить форму');
      }
      onSuccess();
    })
    .catch(() => onFail());
};

export {loadData, sendData};
