const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const scaleValueInput = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');

let scaleValue = SCALE_DEFAULT;

// Записывает масштаб в поле формы и применяет transform к изображению
const applyScale = () => {
  scaleValueInput.value = `${scaleValue}%`;
  previewImage.style.transform = `scale(${scaleValue / 100})`;
};

const onSmallerClick = () => {
  scaleValue = Math.max(scaleValue - SCALE_STEP, SCALE_MIN);
  applyScale();
};

const onBiggerClick = () => {
  scaleValue = Math.min(scaleValue + SCALE_STEP, SCALE_MAX);
  applyScale();
};

const resetScale = () => {
  scaleValue = SCALE_DEFAULT;
  applyScale();
};

const initScale = () => {
  smallerButton.addEventListener('click', onSmallerClick);
  biggerButton.addEventListener('click', onBiggerClick);
  resetScale();
};

export {initScale, resetScale};
