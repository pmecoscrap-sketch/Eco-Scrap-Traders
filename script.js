// Welcome message when page loads
window.onload = function () {
    alert("Welcome to Eco Scrap Traders!");
};

// WhatsApp button click message
function orderNow() {
    alert("Redirecting you to WhatsApp...");
}

// Auto update year in footer
document.addEventListener("DOMContentLoaded", function () {
    const year = new Date().getFullYear();
    document.getElementById("year").textContent = year;
});