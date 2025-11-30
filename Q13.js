function averageTemperature(temps) {
  const total = temps.reduce((sum, t) => sum + t, 0);
  return total / temps.length;
}
const temperatures = [72, 75, 79, 80, 68, 74];
console.log(averageTemperature(temperatures));