

function totalFine(fare) {
    if (typeof fare !== "number" || fare <= 0) {
        return "invalid"
    }
    const serviceCharge = 30;
    const ticketPrice = fare;
    const ticketVat = ticketPrice * (20 / 100);
    const totalFine = ticketPrice + ticketVat + serviceCharge;
    return totalFine;

}
