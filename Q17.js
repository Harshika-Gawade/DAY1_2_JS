function checkFlightSeats(available) {
  return new Promise((resolve, reject) => {
    if (available > 0) {
      resolve("Seats are available. Booking successful!");
    } else {
      reject("No seats available. Booking failed.");
    }
  });
}

checkFlightSeats(5)
  .then(msg => console.log(msg))
  .catch(err => console.log(err));
checkFlightSeats(0)
  .then(msg => console.log(msg))
  .catch(err => console.log(err));