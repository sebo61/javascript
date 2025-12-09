const form=document.getElementById("form");


function onSubmit2(e){

    e.preventDefault();

    const formData=new FormData(form)
    

    const inputValue=formData.get("input");
    const selectValue=formData.get("select");
    const checkboxValue=formData.get("checkbox");

    if(inputValue === "" || selectValue === '0'){
        alert ("formu doldurunuz.");
        return;
    }

    const entries=formData.entries();
  for (let entry of entries){
    console.log(entry);
  }



    console.log(inputValue,selectValue,checkboxValue);

    

//    console.log("form submit");
}

// form.addEventListener("submit",onSubmit);
form.addEventListener("submit",onSubmit2);


