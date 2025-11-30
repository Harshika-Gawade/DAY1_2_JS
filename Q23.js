class InvalidDestinationError extends Error{
    constructor(message){
        super(message);
        this.name="InvalidDestinationError";
    }
}

function validateDestination(destination){
    try{
       if(destination ===""){
         throw new InvalidDestinationError("Destination cannot be empty");
       }
    }
    catch(err){
        console.log(err.name + ": " + err.message);
    }
}
validateDestination("");