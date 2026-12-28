const myLibrary = [];

function Book(author, title, pages, hasBeenRead) {
  // the constructor...
  this.author = author;
  this.title = title;
  this.pages = pages;
  this.hasBeenRead = false;
}

function addBookToLibrary(author, title, pages, hasBeenRead) {
  // take params, create a book then store it in the array
  const newBook = new Book(author, title, pages);

  myLibrary.push(newBook);
}
