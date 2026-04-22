//224143817
let carMake=["VW","BMW","Benz","Audi","Ford","Toyota"]
let makeList=document.getElementById("make-list")
let carName=document.getElementById("car-name")
let carType=document.getElementById("car-type")
let carImage=document.getElementById("car-img")
let guessBtn=document.getElementById("guess-btn")
let correct=document.getElementById("correct")
let total=document.getElementById("total")
let correctCounter=0
let totalGueses=0
let random
//Declaring cars
let cars=[
    {carName:"golf-8",carType:"Hatchback",make:"VW",carImg:"cars/golf.jpg"},
    {carName:"M2",carType:"Compact Executive Car",make:"BMW",carImg:"cars/m2.jpg"},
    {carName:"G63",carType:"Luxury",make:"Benz",carImg:"cars/g63.jpg"},
    {carName:"horch",carType:"Compact Executive Car",make:"Audi",carImg:"cars/horch.jpg"},
    {carName:"cabriolet",carType:"Cars",make:"Ford",carImg:"cars/cabriolet.jpg"},
    {carName:"Corolla",carType:"Compact Car",make:"Toyota",carImg:"cars/corrola.jpg"}
]

carMake.forEach(name => {
    let option=document.createElement("option")
    option.value=name;
    option.textContent=name;
    makeList.appendChild(option)
});

//Creating random function
if(totalGueses==0){
    random=Math.floor(Math.random()*cars.length);
    carName.textContent=cars[random].carName
    carType.textContent=cars[random].carType
    carImage.src=cars[random].carImg
    carImage.style.width="220px";
    carImage.style.height="200px"
    carImage.classList.remove("hidden")
    guessBtn.classList.remove("disabled")
}

guessBtn.addEventListener("click",function(){
     guessBtn.classList.add("disabled");
    if(makeList.value==cars[random].make){
        correctCounter++
        totalGueses++
        correct.textContent=correctCounter;
        total.textContent=totalGueses;
      
    }else
    {
        //increase guess number
        totalGueses++
        total.textContent=totalGueses;
        
    }
    random=Math.floor(Math.random()*6);
    carName.textContent=cars[random].carName
    carType.textContent=cars[random].carType
    carImage.src=cars[random].carImg
    carImage.style.width="200px";
    guessBtn.classList.remove("disabled");
})