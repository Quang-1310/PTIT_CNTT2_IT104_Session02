let checkEndString = (arr1, arr2) => {
    if(arr1.endsWith(arr2)){
        console.log("True");
    }
    else{
        console.log("False");
    }
}

checkEndString("Hello, World!", "Hello");
checkEndString("Hi there!", "there!");