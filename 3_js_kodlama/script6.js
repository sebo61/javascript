function clearHeader() {
    const h1 = document.querySelector("h1");
    h1.remove();


}
// clearHeader();

function removeItem1() {
    // const firstItem=document.querySelector("li:first-child");

    // firstItem.remove();

    const ul = document.querySelector("ul");
    const firstItem = document.querySelector("li:nth-child(2)");
    ul.removeChild(firstItem);


}
function removeItem(number) {
    const ul = document.querySelector("ul");

    const item = document.querySelector(`li:nth-child(${number})`);
    ul.removeChild(item);

}

function removeAll() {
    // const ul=document.querySelector("ul");
    // ul.innerHTML="";
    // 1. yöntem
    const ul = document.querySelector("ul");
    while (ul.firstElementChild) {
        ul.firstElementChild.remove();
    }

}
// removeItem(3);
// removeAll();
