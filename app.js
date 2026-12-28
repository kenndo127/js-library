const myLibrary = [];

function Book(author, title, pages, hasBeenRead = false) {
  // the constructor...
  this.id = crypto.randomUUID();
  this.author = author;
  this.title = title;
  this.pages = pages;
  this.hasBeenRead = hasBeenRead;
}

function addBookToLibrary(author, title, pages) {
  // take params, create a book then store it in the array
  const newBook = new Book(author, title, pages);

  myLibrary.push(newBook);
}
