const produtos = ["Vinhos", "Queijos", "Frios", "Chocolates importados", "Cestas e presentes"];
const listaProdutos = document.getElementById("lista-produtos");

for (const produto of produtos) {
    const item = document.createElement("li");
    item.textContent = produto;
    listaProdutos.appendChild(item);
}