const myLibrary = [];
const openDialogBox = document.querySelector("#openDialogBox");
const dialogBox = document.querySelector("#dialogBox");
const closeDialogBox = document.querySelector("#closeDialogBox");

openDialogBox.addEventListener('click', () => {
    dialogBox.showModal();
});

closeDialogBox.addEventListener('click', () => {
    dialogBox.close();
});

















generateDummyBooks();
console.log(myLibrary);
displayBooks();

















function displayBooks(){
    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    const rowElements = ["author", "title", "pages", "hasBeenRead"];

    myLibrary.forEach( book => {
        const row = document.createElement("tr");

        row.dataset.id = book.id;

        rowElements.forEach( column => {
            const cell = document.createElement("td");

            if(column === "hasBeenRead"){
                if(book.hasBeenRead === false){
                    cell.textContent = "Unread";
                } else {
                    cell.textContent = "Read";
                }
            } else {
                cell.textContent = book[column];
            }

            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}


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

function generateDummyBooks(){
    addBookToLibrary("author 1", "book 1", 10);
    addBookToLibrary("author 2", "book 2", 20);
    addBookToLibrary("author 3", "book 3", 30);
    addBookToLibrary("author 4", "book 4", 40);
    addBookToLibrary("author 5", "book 5", 50);
    addBookToLibrary("author 6", "book 6", 60);
    addBookToLibrary("author 7", "book 7", 70);
    addBookToLibrary("author 8", "book 8", 80);
    addBookToLibrary("author 9", "book 9", 90);
    addBookToLibrary("author 10", "book 10", 100);
}