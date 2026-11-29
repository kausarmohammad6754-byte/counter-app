let count = 0 ;
let countDisplay = document.getElementById("count")
let increaseBtn= document.getElementById("inc");
let resetBtn = document.getElementById("res");
let decreaseBtn = document.getElementById("dec");
// For Increment
increaseBtn.addEventListener("click", function(){
    count++ ;
    countDisplay.innerText = count ;
});
// For Decrement
decreaseBtn.addEventListener("click", function(){
    count--  ;
    countDisplay.innerText = count ;
});
//For Reset
resetBtn.addEventListener("click", function(){
    count = 0 ;
    countDisplay.innerText = count ;
});



fetch("data.json")
.then(response => response.json())
.then(data =>console.log(data[2].name))

fetch("https://jsonplaceholder.typicode.com/posts/1")
.then(response => response.json())
.then(data =>console.log(data))





