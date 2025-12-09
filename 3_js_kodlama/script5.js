function replaceItem1() {
    const firstItem = document.querySelector("li:first-child");
    const li = document.createElement("li");
    li.textContent = "güncellenmiş eleman";

    firstItem.replaceWith(li);

}

function replaceItem2() {
    const secondItem = document.querySelector("li:nth-child(2)");

    secondItem.innerHTML = "güncellenmiş eleman 2";

}

function replaceAllItems() {

    const items = document.querySelectorAll("li");
    for (let i = 0; i < items.length; i++) {
        // items[i].outerHTML="<li>replace all</li>";
        items[i].innerHTML = "replace all";


    }


}
replaceAllItems();


// replaceItem1();
// replaceItem2();

