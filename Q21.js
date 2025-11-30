function libraryManagementSystem(connection){
    try{
       if(connection == false){
          throw new Error("Connection failed");
       }
    }
    catch(err){
        console.log(err.message)
    }
    finally{
        console.log("Closing library database connection...")
    }
}
libraryManagementSystem(false)
