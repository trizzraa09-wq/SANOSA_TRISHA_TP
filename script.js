/* ==================================================
   MY LIBRARY
================================================== */

let myLibrary = [];



/* ==================================================
   ADD BOOK TO MY LIBRARY
================================================== */

function addToLibrary(bookName) {


    /* CHECK IF BOOK ALREADY EXISTS */

    if (myLibrary.includes(bookName)) {

        showMessage(
            "This book is already in your library!"
        );

        return;

    }


    /* ADD BOOK */

    myLibrary.push(bookName);


    /* UPDATE DISPLAY */

    updateLibrary();


    /* FEEDBACK */

    showMessage(
        bookName +
        " has been added to your library!"
    );


}



/* ==================================================
   UPDATE MY LIBRARY
================================================== */

function updateLibrary() {


    const count =
        document.getElementById(
            "libraryCount"
        );


    const myBooks =
        document.getElementById(
            "myBooks"
        );


    const message =
        document.getElementById(
            "libraryMessage"
        );


    /* UPDATE NUMBER */

    count.textContent =
        myLibrary.length;


    /* CLEAR OLD CONTENT */

    myBooks.innerHTML = "";


    /* IF EMPTY */

    if (myLibrary.length === 0) {

        message.textContent =
            "You haven't added any books yet.";

        return;

    }


    /* UPDATE MESSAGE */

    message.textContent =
        "Books saved in your personal library:";


    /* DISPLAY SAVED BOOKS */

    myLibrary.forEach(function(book) {


        const bookElement =
            document.createElement(
                "div"
            );


        bookElement.className =
            "saved-book";


        bookElement.textContent =
            "📖 " + book;


        myBooks.appendChild(
            bookElement
        );


    });


}



/* ==================================================
   SEARCH BOOKS
================================================== */

function searchBooks() {


    const searchInput =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();


    const books =
        document.querySelectorAll(
            ".book-card"
        );


    const noResults =
        document.getElementById(
            "noResults"
        );


    let foundBooks = 0;


    books.forEach(function(book) {


        const title =
            book
            .querySelector("h3")
            .textContent
            .toLowerCase();


        const author =
            book
            .querySelector("p")
            .textContent
            .toLowerCase();


        const category =
            book
            .querySelector(".book-category")
            .textContent
            .toLowerCase();


        if (

            title.includes(searchInput) ||

            author.includes(searchInput) ||

            category.includes(searchInput)

        ) {


            book.style.display =
                "block";


            foundBooks++;


        } else {


            book.style.display =
                "none";


        }


    });


    /* SHOW NO RESULTS */

    if (foundBooks === 0) {

        noResults.style.display =
            "block";

    } else {

        noResults.style.display =
            "none";

    }


}



/* ==================================================
   FILTER BOOKS BY CATEGORY
================================================== */

function filterBooks(
    category,
    clickedButton
) {


    const books =
        document.querySelectorAll(
            ".book-card"
        );


    const buttons =
        document.querySelectorAll(
            ".category"
        );


    const noResults =
        document.getElementById(
            "noResults"
        );


    /* REMOVE ACTIVE FROM ALL BUTTONS */

    buttons.forEach(function(button) {

        button.classList.remove(
            "active"
        );

    });


    /* ADD ACTIVE TO CLICKED BUTTON */

    clickedButton.classList.add(
        "active"
    );


    let foundBooks = 0;


    /* FILTER BOOKS */

    books.forEach(function(book) {


        if (

            category === "all" ||

            book.dataset.category === category

        ) {


            book.style.display =
                "block";


            foundBooks++;


        } else {


            book.style.display =
                "none";


        }


    });


    /* HIDE NO RESULTS */

    if (foundBooks === 0) {

        noResults.style.display =
            "block";

    } else {

        noResults.style.display =
            "none";

    }


}



/* ==================================================
   EXPLORE BOOKS BUTTON
================================================== */

function scrollToBooks() {


    document
        .getElementById("books")
        .scrollIntoView({

            behavior:
                "smooth"

        });


}



/* ==================================================
   SIDEBAR FEEDBACK
================================================== */

function showMessage(message) {


    alert(message);


}



/* ==================================================
   LOGOUT
================================================== */

function logoutUser() {


    alert(
        "You have been logged out of Book Haven."
    );


}