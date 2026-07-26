import { getImagesByQuery } from './js/pixabay-api.js';
import { createGallery, clearGallery, showLoader, hideLoader } from './js/render-functions.js';
import iziToast from 'izitoast';
import "izitoast/dist/css/iziToast.min.css";

const userForm = document.querySelector('.form');

userForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const q = event.target.elements['search-text'].value.trim();

  if (q === '') {
    iziToast.error({
      title: 'Sorry, there are no images matching your search query. Please try again!',
      position: 'topRight'
    });
    return;
  }

  clearGallery();
  showLoader();

  getImagesByQuery(q)
    .then((data) => {
      if (data.hits.length === 0) {
        iziToast.error({
          title: 'Sorry, there are no images matching your search query. Please try again!',
          position: 'topRight'
        });
        return;
      }
      createGallery(data.hits);
    })
    .catch(() => {
      iziToast.error({
        title: 'Something went wrong. Please try again!',
        position: 'topRight'
      });
    })
    .finally(() => {
      hideLoader();
    });

  event.target.reset();
});