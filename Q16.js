class Book {
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }

  showDetails() {
    console.log(`Title: ${this.title}, Author: ${this.author}, Price: ${this.price}`);
  }
}

const book1 = new Book("ABC", "XYZ", 300);
book1.showDetails();
const book2 = new Book("DEF", "UVW", 450);
book2.showDetails();