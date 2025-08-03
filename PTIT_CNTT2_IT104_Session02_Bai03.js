let typeConsole = (type = "log") => {
    if(type === "warn"){
        return console.log(`Đây là type: ${type}`);
    }
    else if(type === "error"){
        return  console.log(`Đây là type: ${type}`);
    }
    else{
        return console.log(`Đây là type: ${type}`);
    }
}

typeConsole("log");
typeConsole("warn");
typeConsole("error");
typeConsole();