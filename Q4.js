function filterPassingMarks(marks) {
  return marks.filter(m => m >= 40);
}
const marks = [35, 42, 67, 89, 23, 45];
console.log(filterPassingMarks(marks));

