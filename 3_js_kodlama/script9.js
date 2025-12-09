const div = document.querySelectorAll("div");

function onclick(e) {
    // console.log(e);

    // console.log(e.clientX);
    // console.log(e.clientY); 
    // console.log(e.offsetX);
    // console.log(e.offsetY);
 
}


div[0].addEventListener("click", onclick);
div[1].addEventListener("click", onclick);
div[2].addEventListener("click", onclick);

document.querySelector("a").addEventListener("click", function(e){
    e.preventDefault();
    console.log("linke basıldı");
});


