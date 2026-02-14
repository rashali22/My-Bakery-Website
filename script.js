function scrollToOrder() {
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

 const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Show message
    orderMessage.style.display = "block";

    // Clear form
    orderForm.reset();

    // Hide message after 5 seconds
    setTimeout(() => {
        orderMessage.style.display = "none";
    }, 5000);
});

