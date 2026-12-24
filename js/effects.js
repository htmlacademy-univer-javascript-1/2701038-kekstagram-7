// Настройки каждого эффекта: фильтр, диапазон, стартовое значение, шаг, единица
const EFFECTS = {
  none: {filter: null},
  chrome: {filter: 'grayscale', range: {min: 0, max: 1}, start: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', range: {min: 0, max: 1}, start: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', range: {min: 0, max: 100}, start: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', range: {min: 0, max: 3}, start: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', range: {min: 1, max: 3}, start: 3, step: 0.1, unit: ''}
};

const effectLevelContainerElement = document.querySelector('.img-upload__effect-level');
const effectLevelValueElement = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const previewImageElement = document.querySelector('.img-upload__preview img');
const effectRadiosElements = document.querySelectorAll('.effects__radio');
const noneRadioElement = document.querySelector('#effect-none');

let currentEffect = 'none';

// При движении слайдера применяет фильтр и пишет значение в скрытое поле
const onSliderUpdate = (values, handle) => {
  if (currentEffect === 'none') {
    return;
  }
  const value = Number(values[handle]);  // ← добавили Number()
  const effect = EFFECTS[currentEffect];
  previewImageElement.style.filter = `${effect.filter}(${value}${effect.unit})`;
  effectLevelValueElement.value = value;
};

// Переключает эффект и сбрасывает уровень до начального (100%)
const switchEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  if (effect.filter === null) {
    effectLevelContainerElement.classList.add('hidden');
    previewImageElement.style.filter = '';
    effectLevelValueElement.value = '';
    return;
  }

  effectLevelContainerElement.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: effect.range,
    start: effect.start,
    step: effect.step
  });
};

const onEffectChange = (evt) => switchEffect(evt.target.value);

const resetEffects = () => {
  noneRadioElement.checked = true;
  switchEffect('none');
};

const initEffects = () => {
  noUiSlider.create(sliderElement, {
    range: {min: 0, max: 100},
    start: 100,
    step: 1,
    connect: 'lower'
  });

  sliderElement.noUiSlider.on('update', onSliderUpdate);

  effectRadiosElements.forEach((radioElement) => {
    radioElement.addEventListener('change', onEffectChange);
  });

  resetEffects();
};

export {initEffects, resetEffects};
