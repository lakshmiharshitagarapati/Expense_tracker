let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("add");
const list = document.getElementById("expense-list");
const total = document.getElementById("total");

function renderExpenses() {
  list.innerHTML = "";
  let sum = 0;
  expenses.forEach((exp, index) => {
    sum += exp.amount;
    let li = document.createElement("li");
    li.innerHTML = `${exp.desc} - ₹${exp.amount} 
      <button onclick="deleteExpense(${index})">❌</button>`;
    list.appendChild(li);
  });
  total.textContent = sum;
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function addExpense() {
  const desc = descInput.value;
  const amount = parseInt(amountInput.value);
  if (desc && amount) {
    expenses.push({ desc, amount });
    descInput.value = "";
    amountInput.value = "";
    renderExpenses();
  }
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  renderExpenses();
}

addBtn.addEventListener("click", addExpense);

renderExpenses();
