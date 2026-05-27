const BASE_URL = "https://api.frankfurter.dev/v2/rate/";
const btn = document.querySelector(".btn")
let dropdowns = document.querySelectorAll(".dropdown select");
let fromcurr = document.querySelector(".from select");
let tocurr = document.querySelector(".to select");
let select;
const countryflag = (element) => {
console.log(element);
let currencycode = element.value;
console.log(currencycode);
let countrycode = countryList[currencycode];
// console.log(countrycode);
let newsrc = `https://flagsapi.com/${countrycode}/shiny/64.png`;
let flag = element.parentElement.querySelector("img")
flag.src = newsrc;
}
for(let select of dropdowns){
    for(let code in countryList )
        {let newoptions = document.createElement("option");
          newoptions.innerText = code;
          newoptions.value = code;
          

          if(select.name === "from" && code === "USD")
          { newoptions.selected = "selected";}
          else if(select.name === "to" && code === "INR"){
            newoptions.selected = "selected";
          }
          select.append(newoptions);}     
          select.addEventListener("change",(evt)=>{
            countryflag(evt.target);
          })  
}
countryflag(fromcurr);
countryflag(tocurr);

btn.addEventListener("click", async (evt) =>{
evt.preventDefault();
// console.log(evt);
let amount = document.querySelector("form input");
let amtval = amount.value;
// console.log(amtval);
if(amtval=="" || amtval <0){
    alert("please enter a valid input");
    return;
}
const URL = `${BASE_URL}${fromcurr.value}/${tocurr.value}`
let response  =  await fetch(URL);
console.log(response);
let exrt = await response.json();
console.log(exrt.rate);
let finalval = exrt.rate * amount.value;
let msg = document.querySelector(".msg h4")
console.log(msg.innerText);
msg.innerText = `${amount.value} ${fromcurr.value} = ${finalval} ${tocurr.value}`;
})

let arrow = document.querySelector(".arrow i");

arrow.addEventListener("click",(evt1)=>{
  console.log("arrow was clicked");
  let temp;
  console.log(fromcurr.value, tocurr.value);
  temp = fromcurr.value
  fromcurr.value = tocurr.value;
  tocurr.value = temp;
console.log(fromcurr.value, tocurr.value);
countryflag(fromcurr);
countryflag(tocurr);
})
