import {loadData} from './api.js';
import {renderPictures} from './pictures.js';
import {initUploadForm} from './form.js';
import {showLoadErrorMessage} from './messages.js';

loadData(renderPictures, showLoadErrorMessage);
initUploadForm();
