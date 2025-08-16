function bookTicket(train, from, to, date, time) {
    let selectedStations = [];
    document.querySelectorAll('input[name="station"]:checked').forEach(checkbox => {
        selectedStations.push(checkbox.value);
    });
    
    localStorage.setItem("train", train);
    localStorage.setItem("from", from);
    localStorage.setItem("to", to);
    localStorage.setItem("date", date);
    localStorage.setItem("time", time);
    localStorage.setItem("station", selectedStations.join(", "));
    
    window.location.href = "booking.html";
}

document.addEventListener("DOMContentLoaded", function() {
    if (document.getElementById("trainDetails")) {
        let train = localStorage.getItem("train");
        let from = localStorage.getItem("from");
        let to = localStorage.getItem("to");
        let date = localStorage.getItem("date");
        let time = localStorage.getItem("time");
        let station = localStorage.getItem("station");
        
        document.getElementById("trainDetails").innerText = `Train: ${train}, From: ${from}, To: ${to}, Date: ${date}, Time: ${time}`;
        document.getElementById("stationDetails").innerText = `Reserved at: ${station}`;
    }
    if (document.getElementById("paymentDetails")) {
        let station = localStorage.getItem("station");
        document.getElementById("paymentDetails").innerText = `Reserved at: ${station}`;
    }
});

function proceedToPayment() {
    window.location.href = "payment.html";
}

function showPaymentFields() {
    let paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    let paymentFields = document.getElementById("paymentFields");
    paymentFields.innerHTML = "";

    if (paymentMethod === "UPI") {
        paymentFields.innerHTML = '<label>Enter UPI ID: <input type="text" required></label>';
    } else if (paymentMethod === "Net Banking") {
        paymentFields.innerHTML = '<label>Select Bank: <select required><option>Bank A</option><option>Bank B</option></select></label>';
    } else if (paymentMethod === "Debit/Credit Card") {
        paymentFields.innerHTML = '<label>Card Number: <input type="text" required></label><label>CVV: <input type="password" required></label>';
    }
}