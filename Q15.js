const books = ["Book1", "Book2", "Book3"];
const librarian = { name: "Rahul", branch: "City Library" };

const [firstBook, secondBook] = books;
const { name, branch } = librarian;
console.log("First Book:", firstBook);
console.log("Second Book:", secondBook);
console.log("Librarian Name:", name);
console.log("Library Branch:", branch);