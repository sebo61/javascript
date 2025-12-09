function insertElement() {
    const ul = document.querySelector("#myList");

    const h1 = document.createElement("h1");


    h1.textContent = "insertAdjacentElement";
    ul.insertAdjacentElement("beforebegin", h1);


}
insertElement();


function insertText() {
    const item = document.querySelector("li:first-child");
    item.insertAdjacentText("afterbegin", "insertAdjacentText");



}

// insertText();


function insertHTML() {
    const item = document.querySelector("li:nth-child(2)");
    item.insertAdjacentHTML("beforeend", "<h2>insertAdjacentHTML</h2>");


}
insertHTML();

function insertBefore() {
    const ul = document.querySelector("#myList");

    const li = document.createElement("li");
    li.textContent = "insertBefore";

    const secondLi = document.querySelector("li:nth-child(2)");
    ul.insertBefore(li, secondLi);


}
insertBefore();

