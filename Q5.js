const scores = [20, 45, 60, 75, 30];

// a. Convert to points
const points = scores.map(s => s * 10);

// b. Scores above 50
const above50 = scores.filter(s => s > 50);

// c. Total team score
const totalScore = scores.reduce((acc, val) => acc + val, 0);
console.log("Points:", points);
console.log("Scores above 50:", above50);
console.log("Total team score:", totalScore);