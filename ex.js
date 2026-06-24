const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const historyEl = document.getElementById("history");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function addTransaction() {
    const text = document.getElementById("text").value;
    const amount = Number(document.getElementById("amount").value);

    if (text === "" || amount === 0) {
        alert("Please enter valid data");
        return;
    }

    const transaction = { text, amount };

    transactions.push(transaction);
    addTransactionToDOM(transaction);
    updateValues();
    updateLocalStorage();

    document.getElementById("text").value = "";
    document.getElementById("amount").value = "";
}


function addTransactionToDOM(transaction) {
    const item = document.createElement("li");
    item.classList.add(transaction.amount > 0 ? "plus" : "minus");

    const sign = transaction.amount > 0 ? "+" : "-";

    item.innerHTML = `
        ${transaction.text}
        <span>${sign}₹${Math.abs(transaction.amount)}</span>
    `;

    historyEl.appendChild(item);
}


function updateValues() {
    const amounts = transactions.map(t => t.amount);

    const income = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
    const expense = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);
    const balance = income + expense;

    incomeEl.innerText = `₹${income}`;
    expenseEl.innerText = `₹${Math.abs(expense)}`;
    balanceEl.innerText = `₹${balance}`;
}


function updateLocalStorage() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}


function init() {
    historyEl.innerHTML = "";
    transactions.forEach(addTransactionToDOM);
    updateValues();
}

init();
