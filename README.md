# Library

A small browser app for keeping track of your books, built with plain HTML, CSS and JavaScript as part of [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-library).

## Features

- Add a book (author, title, number of pages, read status) through a dialog form
- View all books in a table
- Toggle a book between Read and Unread
- Remove a book

## Running it

No build step or dependencies. Clone the repository and open `index.html` in a modern browser.

## How it works

- Books are `Book` objects stored in the `myLibrary` array.
- Each book gets a unique ID from `crypto.randomUUID()`.
- `toggleRead()` lives on `Book.prototype`, so all books share it.
- The array is the source of truth. After every change, `displayBooks()` rebuilds the table from it.

## What I practised

Constructors and prototypes, DOM manipulation, event handling, the `<dialog>` element, and keeping data separate from display.

## Limitations

Data is not saved. Reloading the page clears the library.
