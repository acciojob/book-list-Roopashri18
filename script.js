//your JS code here. If required.
const form = document.getElementById("book-form");
const bookList = document.getElementById("book-list");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop the page from reloading

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const isbn = document.getElementById("isbn").value;

    const row = document.createElement("tr");

    [title, author, isbn].forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "btn btn-danger btn-sm delete";
    clearBtn.textContent = "X";
    actionCell.appendChild(clearBtn);
    row.appendChild(actionCell);

    bookList.appendChild(row);
    form.reset(); // clear the input fields
});

// One listener handles the clear button in every row
bookList.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete")) {
        e.target.closest("tr").remove();
    }
});