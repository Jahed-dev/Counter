
let plusBtn = document.querySelector('.plusBtn');
let result = document.querySelector('.result');


function increaseNumber(){
  newValue = Number(result.value) + 1;
   result.value = newValue;
}

plusBtn.addEventListener('click',increaseNumber);


let minus = document.querySelector('.minus');

function removeNumber(){
    if(result.value>1){
   newValue = Number(result.value) - 1;
   result.value = newValue;
    }
}

minus.addEventListener('click',removeNumber);


function somthing(){
    if(result.value <=0){
        result.value = 1;
    }
}

result.addEventListener('keyup', somthing);
