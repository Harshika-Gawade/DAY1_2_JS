class InvalidBookError extends Error{
    constructor(message){
        super(message);
        this.name="InvalidBookError"
    }
}

function addBook(bookPrice){
    try{
         if(bookPrice <= 0){
            throw new InvalidBookError("Book price cannot be zero or negative");
         }
    }
    catch(err){
        console.log(err.name + ": " + err.message);
    }
}
addBook(0);