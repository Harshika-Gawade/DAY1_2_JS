function highestMarkStudent(students) {
  let top = students[0];
  students.forEach(s => {
    if (s.marks > top.marks) top = s;
  });
  console.log(top);
}
const students = [
  { name: "John", marks: 85 },
  { name: "Jane", marks: 92 },
  { name: "Jim", marks: 78 }
];
highestMarkStudent(students);