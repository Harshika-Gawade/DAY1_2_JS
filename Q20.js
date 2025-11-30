function confirmBooking(paymentStatus){
    checkStatus(paymentStatus);
}
function checkStatus(paymentStatus){
    try{
       if(paymentStatus === 'unpaid'){
            throw new Error('Payment is pending. Please complete the payment to confirm your booking.');
       }
    }
    catch(error){
      console.log(error.message);
    }
}
confirmBooking('unpaid');