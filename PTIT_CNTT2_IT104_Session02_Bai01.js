let sum = (arr) => {
    return arr.reduce((total,number) => {
        if(number % 2 === 0){
            total += number
        }
    return total;
    }, 0);
}

let arr = [1,2,3,4,5,6];
console.log(sum(arr));
