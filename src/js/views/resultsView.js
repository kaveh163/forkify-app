import icons from 'url:../../img/icons.svg';
import View from './View.js';
import previewView from './previewView.js';
class ResultsView extends View {
  _parentElement = document.querySelector('.results');
  // Unique to the view
  _errorMessage = 'No recipes found for your query! Please try again';
  // success message: Unique to the view
  _message = '';
  _generateMarkup() {
    return this._data.map(result => previewView.render(result, false)).join('');
  }
}
export default new ResultsView();
