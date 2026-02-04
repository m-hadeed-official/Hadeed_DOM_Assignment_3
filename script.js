//task 1:

let t1Img = document.getElementById("t1Img");
let imgSrc = t1Img.getAttribute("src")
console.log("task 1 : ",imgSrc);

// task 2:
let t2Img = document.getElementById("t2Img")
let t2Btn = document.getElementById("t2Btn")
t2Btn.addEventListener("click",()=>{
    t2Img.setAttribute("src" , "img/sample_Img_Boy.jpg")
})

//Task 3:

let t3Inp = document.getElementById("t3Inp");
t3Inp.setAttribute("placeholder" , "Enter your name")

// task 4:

let t4Inp = document.getElementById("t4Inp");
let t4Btn = document.getElementById("t4Btn");
t4Btn.addEventListener("click" , ()=>{
    t4Inp.removeAttribute("disabled")
    t4Inp.setAttribute("placeholder" , "I am enabled."); // extra addition
})



//task 5:

let t5Para = document.getElementById("t5Para");
console.log("task 5 : ",t5Para.hasAttribute("class"));

//task 6:
let t6Link = document.getElementById("t6Link");  
let t6Btn = document.getElementById("t6Btn");
t6Btn.addEventListener("click" , ()=>{
    t6Link.setAttribute("href" , "https://www.facebook.com/");
    t6Link.innerText = "click here to go to FACEBOOK";
})  

