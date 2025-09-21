onload = () =>{
        document.body.classList.remove("container");

    let button = document.querySelector(".message");
    console.log(button);
    button.addEventListener("click", () => {
        console.log("click");

    let popup = document.querySelector(".popup");
    popup.classList.add("active");
 });
};



