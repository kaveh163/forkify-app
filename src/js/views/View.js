import icons from 'url:../../img/icons.svg';
export default class View {
  _data;
  /**
   * Render the received object to the DOM
   * @param {Object | Object[]} data the data to be rendered (e.g. recipe)
   * @param {boolean} [render=true] If false, create markup string instead of rendering to the DOM
   * @returns {undefined | string} A markup string is returned if render=false
   * @this {Object} View instance
   * @author Jonas Schmedtmann
   * @todo Finish implementation
   */
  render(data, render = true) {
    if (!data || (Array.isArray(data) && data.length === 0))
      return this.renderError();
    this._data = data;
    const markup = this._generateMarkup();
    if (!render) return markup;
    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }
  // only update text and attributes in the DOM. So without having to re-render the entire view. we will want this update method to be available on all the views
  update(data) {
    this._data = data;
    // Compare the markups, compare the new HTML to the new HTML, and change text and attributes that actually have changed from the old version to the new version. convert this Markup string to a DOM object that's living in the memory and that we can then use to compare with the actual DOM that's on the page.
    const newMarkup = this._generateMarkup();
    // create a range.
    // this will convert that string into real DOM Node objects. this newDOM is like a big object which is like a virtual DOM. So a DOM that is not really living on the page but which lives in our memory. And so we can now use that DOM as if it was the real DOM on our page. returns a DocumentFragment node that acts as an invisible container holding all your parsed newMarkup elements inside it.
    const newDOM = document.createRange().createContextualFragment(newMarkup);
    const newElements = Array.from(newDOM.querySelectorAll('*'));
    // querySelector and querySelectorAll always select the children
    const curElements = Array.from(this._parentElement.querySelectorAll('*'));
    newElements.forEach((newEl, i) => {
      const curEl = curElements[i];
      // this method compares the content within the nodes
      // console.log(curEl, newEl.isEqualNode(curEl));
      // Updates changed text.
      if (
        // this condition below works because of the indentation of the markup. 2 parent divs will have textNode as their first child because of the indentation. newEl.firstChild.nodeValue will then contain whitespace ("\n            "). trimming it with  .trim() removes the whitespace, producing "", so the second condition would fail. so the elements that have text directly inside them would pass this condition below.
        !newEl.isEqualNode(curEl) &&
        // if the element only contains text, because it is the only thing we want to replace. firstChild is the text node
        newEl.firstChild?.nodeValue.trim() !== ''
      ) {
        //console.log('💥', newEl.firstChild.nodeValue.trim());
        curEl.textContent = newEl.textContent;
      }
      // Update changed Attributes. Example: buttons
      if (!newEl.isEqualNode(curEl)) {
        Array.from(newEl.attributes).forEach(attr =>
          curEl.setAttribute(attr.name, attr.value),
        );
      }
    });
  }
  _clear() {
    this._parentElement.innerHTML = '';
  }
  renderSpinner() {
    const markup = `
              <div class="spinner">
                <svg>
                  <use href="${icons}#icon-loader"></use>
                </svg>
              </div>
        `;
    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }
  renderError(message = this._errorMessage) {
    const markup = `
            <div class="error">
                <div>
                    <svg>
                    <use href="${icons}#icon-alert-triangle"></use>
                    </svg>
                </div>
                <p>${message}</p>
            </div>
        `;
    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }
  renderMessage(message = this._message) {
    const markup = `
            <div class="message">
                <div>
                    <svg>
                    <use href="${icons}#icon-smile"></use>
                    </svg>
                </div>
                <p>${message}</p>
            </div>
        `;
    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }
}
