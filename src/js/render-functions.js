import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const gallery = document.querySelector('.gallery');
const loader = document.querySelector(".loader")
let lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
});

function createGallery(images){
  const markup = images.map(({webformatURL, largeImageURL, tags, likes, views, comments, downloads}) => {
    return `<a href="${largeImageURL}" class="galleryItem">
      <img src="${webformatURL}" alt="${tags}" title="${tags}" loading="lazy" />
      <div class="info">
        <p class="info-item">
          <b>Likes</b>
          ${likes}
        </p>
        <p class="info-item">
          <b>Views</b>
          ${views}
        </p>
        <p class="info-item">
          <b>Comments</b>
          ${comments}
        </p>
        <p class="info-item">
          <b>Downloads</b>
          ${downloads}
        </p>
      </div>
    </a>`
  }).join('');

  gallery.innerHTML = markup;
  lightbox.refresh();
}

function clearGallery(){
  gallery.innerHTML = '';
}

function showLoader(){
  loader.classList.add('active');
}

function hideLoader(){
  loader.classList.remove('active');
}

export { createGallery, clearGallery, showLoader, hideLoader };