// Настройки каждого эффекта: фильтр, диапазон, стартовое значение, шаг, единица
const EFFECTS = {
  none: {filter: null},
  chrome: {filter: 'grayscale', range: {min: 0, max: 1}, start: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', range: {min: 0, max: 1}, start: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', range: {min: 0, max: 100}, start: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', range: {min: 0, max: 3}, start: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', range: {min: 1, max: 3}, start: 3, step: 0.1, unit: ''}
};

const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');
const previewImage = document.querySelector('.img-upload__preview img');
const effectRadios = document.querySelectorAll('.effects__radio');
const noneRadio = document.querySelector('#effect-none');

let currentEffect = 'none';

// При движении слайдера применяет фильтр и пишет значение в скрытое поле
const onSliderUpdate = (values, handle) => {
  if (currentEffect === 'none') {
    return;
  }
  const value = values[handle];
  const effect = EFFECTS[currentEffect];
  previewImage.style.filter = `${effect.filter}(${value}${effect.unit})`;
  effectLevelValue.value = value;
};

// Переключает эффект и сбрасывает уровень до начального (100%)
const switchEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[effectName];

  if (effect.filter === null) {
    effectLevelContainer.classList.add('hidden');
    previewImage.style.filter = '';
    effectLevelValue.value = '';
    return;
  }

  effectLevelContainer.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: effect.range,
    start: effect.start,
    step: effect.step
  });
};

const onEffectChange = (evt) => switchEffect(evt.target.value);

const resetEffects = () => {
  noneRadio.checked = true;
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

  effectRadios.forEach((radio) => {
    radio.addEventListener('change', onEffectChange);
  });

  resetEffects();
};

export {initEffects, resetEffects};
