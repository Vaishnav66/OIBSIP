let profileImage = "";

/* Preview Image */

const imageInput =
document.getElementById(
"profileImage"
);

if(imageInput){

imageInput.addEventListener(
"change",
function(){

const file =
this.files[0];

if(file){

const reader =
new FileReader();

reader.onload =
function(e){

profileImage =
e.target.result;

document
.getElementById("preview")
.src =
profileImage;

document
.getElementById("preview")
.style.display =
"block";
};

reader.readAsDataURL(file);

}

});
}

/* Show Password */

function togglePassword(id){

const field =
document.getElementById(id);

field.type =
field.type === "password"
?
"text"
:
"password";
}

/* Password Strength */

function checkStrength(){

let password =
document.getElementById(
"password"
).value;

let strength =
document.getElementById(
"strength"
);

if(password.length < 6){

strength.innerHTML =
"Weak Password";

strength.style.color =
"red";
}

else if(password.length < 10){

strength.innerHTML =
"Medium Password";

strength.style.color =
"orange";
}

else{

strength.innerHTML =
"Strong Password";

strength.style.color =
"green";
}
}

/* Email Validation */

function validateEmail(email){

const regex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

return regex.test(email);
}

/* Register */

function register(){

let username =
document.getElementById(
"username"
).value.trim();

let email =
document.getElementById(
"email"
).value.trim();

let password =
document.getElementById(
"password"
).value;

let confirmPassword =
document.getElementById(
"confirmPassword"
).value;

if(
username === "" ||
email === "" ||
password === ""
){

alert(
"Please fill all fields"
);

return;
}

if(
!validateEmail(email)
){

alert(
"Invalid Email Address"
);

return;
}

if(
password !== confirmPassword
){

alert(
"Passwords do not match"
);

return;
}

let users =
JSON.parse(
localStorage.getItem(
"users"
)
)
|| [];

let exists =
users.find(
user =>
user.email === email
);

if(exists){

alert(
"Email already registered"
);

return;
}

users.push({

username,
email,
password,
profileImage

});

localStorage.setItem(

"users",

JSON.stringify(users)

);

alert(
"Registration Successful"
);

window.location.href =
"index.html";
}

/* Login */

function login(){

    let email =
    document.getElementById(
    "loginEmail"
    ).value;

    let password =
    document.getElementById(
    "loginPassword"
    ).value;

    let users =
    JSON.parse(
    localStorage.getItem("users")
    ) || [];

    let userIndex =
    users.findIndex(
        u =>
        u.email === email &&
        u.password === password
    );

    if(userIndex !== -1){

        let user = users[userIndex];

        // Store previous login
        let previousLogin =
        user.currentLogin || "First Login";

        user.lastLogin =
        previousLogin;

        // Save current login
        user.currentLogin =
        new Date().toLocaleString();

        users[userIndex] = user;

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(user)
        );

        window.location.href =
        "dashboard.html";
    }
    else{

        alert("Invalid Credentials");
    }
}

/* Forgot Password */

function resetPassword(){

let email =
document.getElementById(
"resetEmail"
).value;

let users =
JSON.parse(
localStorage.getItem(
"users"
)
)
|| [];

let user =
users.find(
u =>
u.email === email
);

if(user){

let newPassword =
prompt(
"Enter New Password"
);

if(newPassword){

user.password =
newPassword;

localStorage.setItem(
"users",
JSON.stringify(users)
);

alert(
"Password Updated"
);

window.location.href =
"index.html";
}
}
else{

alert(
"Email Not Found"
);
}
}

/* Logout */

function logout(){

localStorage.removeItem(
"loggedInUser"
);

window.location.href =
"index.html";
}