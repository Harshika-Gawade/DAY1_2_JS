function totalBudget(movies) {
  return movies.reduce((sum, m) => sum + m.budget, 0);
}

const movies = [
  { title: "Inception", budget: 160 },
  { title: "The Room", budget: 6 },
  { title: "Interstellar", budget: 165 }
];

console.log(totalBudget(movies));