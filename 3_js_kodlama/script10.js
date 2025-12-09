const input = document.getElementById("text");

// function onKeyPress() {
//     console.log("key pressed");
// }

function onKeyup() {
    console.log("key up");
}
function onKeyup() {
    console.log("key up");
}
// input.addEventListener("keypress", onKeyPress);
// input.addEventListener("keyup", onKeyup);

function onKeydown(e) {
    // console.log(e);
    // console.log(e.key);
    // document.getElementById("title").textContent += e.key;

    // if (e.key == 'Enter') {
    //     alert("enter basıldı");
    // }
    // if (e.keyCode == 13) {
    //     alert("enter basıldı");
    // }
    // if(e.repeat){
    //     alert(`${e.key} tekrarlanıyor`)
    // }
    if (e.ctrlKey && e.key == 'a') {

        alert("ctrl + a tuşlarına basıldı");
    }

}


input.addEventListener("keydown", onKeydown);
