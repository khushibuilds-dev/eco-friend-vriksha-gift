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
        const avatarImg = user.profilePic 
          ? `<img src="${user.profilePic}" style="width:30px; height:30px; border-radius:50%; object-fit:cover; border:1.5px solid #2d6a4f;" />`
          : `<span style="background:#1b4332; color:#fff; width:28px; height:28px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:bold;">${user.name.charAt(0).toUpperCase()}</span>`;

        navAuthArea.innerHTML = `
          <a href="my-forest.html" style="display:inline-flex; align-items:center; gap:6px; background:#eaf6ee; padding:4px 10px; border-radius:20px; border:1px solid #b7e4c7;">
            ${avatarImg}
            <span>${user.name.split(" ")[0]}</span>
          </a>
          <span class="credit-badge" style="margin-left: 8px;">🌱 ${user.credits}/3</span>
          <button onclick="logoutUser()" class="btn btn-outline" style="padding: 5px 10px; margin-left: 8px; font-size: 0.8rem;">Logout</button>
        `;
    }

}

document.addEventListener("DOMContentLoaded", updateNavbar);
