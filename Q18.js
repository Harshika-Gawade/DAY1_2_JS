function fetchHotelBooking(bookingDetails) {
    return new Promise((resolve, reject) => {
        if(bookingDetails){
            resolve("Booking details fetched");
        }
        else{
            reject("Booking details not fetched");
        }  
    });
}

async function displayBooking(bookingDetails){
    try{
       const result = await fetchHotelBooking(bookingDetails);
       if(result){
           console.log(result);
       }
    }
    catch(error){
        console.log(error);
    }
}
displayBooking(true); 