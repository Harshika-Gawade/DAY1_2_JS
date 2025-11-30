const goals = [1, 2, 3, 0, 2];

const totalGoals = goals.reduce((sum, g) => sum + g, 0);
console.log("Total goals scored in the season:", totalGoals);