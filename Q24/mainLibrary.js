import { libraryName } from "./library.js";
import { listBooks } from "./library.js";
import { Book } from "./library.js";

console.log("Welcome to " + libraryName);
console.log("Available books: " + listBooks());

const newBook = new Book("The Catcher in the Rye");
console.log("New book added: " + newBook.title); 