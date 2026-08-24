var input1 = document.querySelector("#input");
var p = document.querySelector("#p");
var btn1 = document.querySelector("#btn1");

btn1.addEventListener("click", () => {
    p.innerHTML += input1.value + "<br><br>";
    input1.value = "";
});
