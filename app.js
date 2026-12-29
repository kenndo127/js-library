const myLibrary = [];
const openDialogBox = document.querySelector("#openDialogBox");
const dialogBox = document.querySelector("#dialogBox");
const closeDialogBox = document.querySelector("#closeDialogBox");
const form = document.querySelector("form");

openDialogBox.addEventListener('click', () => {
    dialogBox.showModal();
});

closeDialogBox.addEventListener('click', () => {
    dialogBox.close();
});

form.addEventListener('submit', (event) => {

    event.preventDefault();

    const author = document.querySelector("#author").value;
    const title = document.querySelector("#title").value;
    const pages = document.querySelector("#pages").value;
    const status = document.querySelector("input[name='status']:checked").value;

    addBookToLibrary(author, title, pages, status);
    displayBooks();

    form.reset();
    dialogBox.close();
});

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

                cell.classList.add("status-cell");

                const toggleBtn = document.createElement("button");
                toggleBtn.classList.add("toggle-btn");
                toggleBtn.textContent = book.hasBeenRead ? "Read" : "Unread";

                toggleBtn.addEventListener("click", () => {
                    book.toggleRead();
                    displayBooks();
                });

                cell.appendChild(toggleBtn)

            } else {
                cell.textContent = book[column];
            }

            row.appendChild(cell);
        });

        const deleteCell = document.createElement("td");
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent = "Remove";

        deleteBtn.addEventListener("click", () => {
            const index = myLibrary.findIndex((item) => item.id === book.id);
            if (index !== -1) {
                myLibrary.splice(index, 1);
                displayBooks();
            }
        });

        deleteCell.appendChild(deleteBtn);
        row.appendChild(deleteCell);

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

Book.prototype.toggleRead = function() {
  this.hasBeenRead = !this.hasBeenRead;
};


function addBookToLibrary(author, title, pages, hasBeenRead) {
  // take params, create a book then store it in the array
    let status = false;
    if(hasBeenRead === "read"){
        status = true;
    }
  const newBook = new Book(author, title, pages, status);
  myLibrary.push(newBook);
}