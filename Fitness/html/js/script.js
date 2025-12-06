 // Show modal on register btn
        document.getElementById('register-btn').onclick = function(e) {
            e.preventDefault();
            var modal = new bootstrap.Modal(document.getElementById('authModal'));
            modal.show();
        };
        // Switch tabs from links
        function switchTab(tab){
            if(tab == "signup"){
                document.getElementById('signup-tab').click();
            }else{
                document.getElementById('login-tab').click();
            }
        }
        // After login/signup, hide register btn, show user section
        function doLogin(){
            bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
            document.getElementById('auth-section').classList.add('d-none');
            document.getElementById('user-section').classList.remove('d-none');
        }
        function doSignup(){
            bootstrap.Modal.getInstance(document.getElementById('authModal')).hide();
            document.getElementById('auth-section').classList.add('d-none');
            document.getElementById('user-section').classList.remove('d-none');
        }
        // Wishlist/Cart/Profile/Notification click actions
        document.getElementById('wishlist-btn').onclick = function(){ window.location.href = "wishlist.html"; };
        document.getElementById('cart-btn').onclick = function(){ window.location.href = "cart.html"; };
        document.getElementById('profile-icon').onclick = function(e){
            e.stopPropagation();
            let dropdown = document.getElementById('profile-dropdown');
            dropdown.style.display = dropdown.style.display === "block" ? "none": "block";
        };
        // Hide dropdown on outside click
        document.addEventListener("click", function(e){
            if(!e.target.closest('#profile-icon') && !e.target.closest('#profile-dropdown')){
                document.getElementById('profile-dropdown').style.display = "none";
            }
        });
        document.getElementById('notify-btn').onclick = function(e){
            e.preventDefault();
            document.getElementById('notification-popup').style.display = "flex";
        };
        function hideNotification(){
            document.getElementById('notification-popup').style.display = "none";
        }
        document.getElementById('logout-btn').onclick = function(e){
            e.preventDefault();
            document.getElementById('auth-section').classList.remove('d-none');
            document.getElementById('user-section').classList.add('d-none');
            document.getElementById('profile-dropdown').style.display = "none";
        };
