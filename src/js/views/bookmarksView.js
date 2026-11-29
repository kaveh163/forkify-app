import icons from 'url:../../img/icons.svg';
import View from './View.js';
import previewView from './previewView.js';
class BookmarksView extends View {
  _parentElement = document.querySelector('.bookmarks__list');
  // Unique to the view
  _errorMessage = 'No bookmarks yet. Find a nice recipe and bookmark it ;)';
  // success message: Unique to the view
  _message = '';
  addHandlerRender(handler) {
    window.addEventListener('load', handler);
  }
  _generateMarkup() {
    return this._data
      .map(bookmark => previewView.render(bookmark, false))
      .join('');
  }
}
export default new BookmarksView();
