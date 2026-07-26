import axios from "axios";

const API_KEY = "56857703-f84f39356c5aa97145c5e1f6b"

function getImagesByQuery(query){
  const data = axios.get(`https://pixabay.com/api/?key=${API_KEY}&q=${query}&image_type=photo&orientation=horizontal&safesearch=true&per_page=40&page=1`)
    .then(response => response.data)
  return data
}

export { getImagesByQuery };