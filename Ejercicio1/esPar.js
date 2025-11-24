function esPar(num){
   return num%2 == 0 ? "par" : "impar"; 
}

for(let i = 0;i<500;i++){
    num = Math.floor(Math.random()*100+1)

    console.log(`el numero ${num} es ${esPar(num)}`);
}
