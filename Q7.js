function filterTopMovies(movies) {
  return movies.filter(m => m.rating > 8);
}
const movies = [
  { title: "Inception", rating: 8.8 },
  { title: "The Room", rating: 3.7 },  
  { title: "Interstellar", rating: 8.6 },]
console.log(filterTopMovies(movies));