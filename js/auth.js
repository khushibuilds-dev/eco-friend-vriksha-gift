function getCurrentUser(){
    return JSON.parse(localStorage.getItem("vrikshaCurrentUser"));

}


// ye credit free certicte ko save or update krega
function saveCurrentUser(user) {
    localStorage.setItem("vrikshaCurrentUser", JSON.stringify(user));

    let users = JSON.parse(localStorage.getItem("vrikshaUsers")) || [];
    const index = users.findIndex(u => u.email === user.email);
    if(index !== -1){
        users[index] = user;
        localStorage.setItem("vrikshaUsers", JSON.stringify(users));
    }
}

// ye new user ko register karega

function registerUser(name, email, password){
    let users = JSON.parse(localStorage.getItem("vrikshaUsers")) || [];

    if(users.some(u => u.email === email)) {
        alert("This email has aleready registered! Please Login.");
        return false;
    }

    const newUser = {
        name: name,
        email: email,
        password: password,
        credits: 3,
        certificates: [],
        orders: []
    };

    users.push(newUser);
    localStorage.setItem("vrikshaUsers", JSON.stringify(users));
    localStorage.setItem("vrikshaCurrentUser", JSON.stringify(newUser));
    return true
}

function loginUser(email, password){
    let users = JSON.parse(localStorage.getItem("vrikshaUsers")) || [];
    const foundUser = users.find(u => u.email === email && u.password === password);


    if(foundUser) {
        localStorage.setItem("vrikshaCurrentUser", JSON.stringify(foundUser));
        return true;
    } else {
        alert("Incorrect email or password! check it once.");
        return false;
    }
}

function logoutUser(){
    localStorage.removeItem("vrikshaCurrentUser");
    alert("You have successfuly logout!");
    window.location.href = "index.html"
}

function updateNavbar(){
    const user = getCurrentUser();
    const navAuthArea = document.getElementById("navAuthArea");
    const cartCountE1 = document.getElementById("cartCount");

    const cart = JSON.parse(localStorage.getItem("vrikshaCart")) || [];
    if(cartCountE1) {
        cartCountE1.innerText = cart.reduce((sum, item) => sum + item.qty, 0);
    }


    if(user && navAuthArea) {
        navAuthArea.innerHTML = `
        <span class="credit-badge">🌱 Credits: ${user.credits}/3</span>
        <a href="my-forest.html" style="margin-left: 10px;">🌳 My Forest</a>
        <button onclick="logoutUser()" class="btn btn-outline" style="padding: 5px 12px; margin-left: 10px; font-size: 0.85rem;">Logout</button>
        `;
    }
}

document.addEventListener("DOMContentLoaded", updateNavbar);
