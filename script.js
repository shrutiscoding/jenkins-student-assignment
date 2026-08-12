let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");


// Add Expense
expenseForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = parseFloat(
        document.getElementById("amount").value
    );
    const category = document.getElementById("category").value;

    if (!title || isNaN(amount) || amount <= 0 || !category) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    saveExpenses();

    expenseForm.reset();

    displayExpenses();
    updateDashboard();
    categorySummary();

    alert("Expense added successfully!");
});


// Display Expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    const emptyMessage = document.getElementById("emptyMessage");

    if (expenses.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    expenses.forEach((expense, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>

            <td>
                ${escapeHTML(expense.title)}
            </td>

            <td class="amount">
                ₹${expense.amount.toFixed(2)}
            </td>

            <td>
                <span class="category">
                    ${escapeHTML(expense.category)}
                </span>
            </td>

            <td>
                <button
                    class="delete-btn"
                    onclick="deleteExpense(${expense.id})">
                    Delete
                </button>
            </td>
        `;

        expenseList.appendChild(row);
    });
}


// Delete Expense
function deleteExpense(id) {

    expenses = expenses.filter(
        expense => expense.id !== id
    );

    saveExpenses();

    displayExpenses();
    updateDashboard();
    categorySummary();
}


// Clear All Expenses
function clearAllExpenses() {

    if (expenses.length === 0) {
        alert("No expenses to clear.");
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to delete all expenses?"
    );

    if (confirmation) {

        expenses = [];

        saveExpenses();

        displayExpenses();
        updateDashboard();
        categorySummary();
    }
}


// Calculate Total
function calculateTotal() {

    return expenses.reduce(
        (total, expense) =>
            total + expense.amount,
        0
    );
}


// Update Dashboard
function updateDashboard() {

    const total = calculateTotal();

    document.getElementById(
        "totalExpense"
    ).textContent = `₹${total.toFixed(2)}`;

    document.getElementById(
        "totalTransactions"
    ).textContent = expenses.length;

    const categories = new Set(
        expenses.map(expense => expense.category)
    );

    document.getElementById(
        "totalCategories"
    ).textContent = categories.size;
}


// Category Summary
function categorySummary() {

    const summaryContainer =
        document.getElementById("categorySummary");

    summaryContainer.innerHTML = "";

    if (expenses.length === 0) {

        summaryContainer.innerHTML =
            `<p class="empty">No expenses recorded.</p>`;

        return;
    }

    const summary = {};

    expenses.forEach(expense => {

        if (!summary[expense.category]) {
            summary[expense.category] = 0;
        }

        summary[expense.category] += expense.amount;
    });

    const total = calculateTotal();

    Object.keys(summary).forEach(category => {

        const amount = summary[category];

        const percentage =
            (amount / total) * 100;

        const item = document.createElement("div");

        item.className = "category-item";

        item.innerHTML = `
            <div class="category-header">

                <span class="category-name">
                    ${escapeHTML(category)}
                </span>

                <span class="category-amount">
                    ₹${amount.toFixed(2)}
                </span>

            </div>

            <div class="progress">
                <div
                    class="progress-bar"
                    style="width: ${percentage}%">
                </div>
            </div>
        `;

        summaryContainer.appendChild(item);
    });
}


// Save Data
function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}


// Basic HTML escaping
function escapeHTML(value) {

    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// Initial Load
displayExpenses();
updateDashboard();
categorySummary();