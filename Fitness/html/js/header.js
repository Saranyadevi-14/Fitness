// PROFILE DROPDOWN
document.getElementById('profile-icon').onclick = function (e) {
    e.stopPropagation();
    let drop = document.getElementById('profile-dropdown');
    drop.style.display = drop.style.display === "block" ? "none" : "block";
};

document.addEventListener("click", function (e) {
    if (!e.target.closest('#profile-dropdown') && !e.target.closest('#profile-icon')) {
        document.getElementById('profile-dropdown').style.display = "none";
    }
});

// Icons Navigation
document.getElementById('wishlist-btn').onclick = () =>
    window.location.href = "wishlist.html";

document.getElementById('cart-btn').onclick = () =>
    window.location.href = "cart.html";

// Notification Popup
document.getElementById('notify-btn').onclick = () =>
    document.getElementById('notification-popup').style.display = "flex";

function hideNotification() {
    document.getElementById('notification-popup').style.display = "none";
}