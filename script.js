function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let dob = document.getElementById("dob").value;
    let city = document.getElementById("city").value;
    let state = document.getElementById("state").value;
    let address = document.getElementById("address").value;
    if (name == "") {
        alert("Please enter your name");
        return false;
    }
    if (email == "") {
        alert("Please enter your email");
        return false;
    }
    if (mobile == "") {
        alert("Please enter your mobile number");
        return false;
    }
    if (mobile.length != 10 || isNaN(mobile)) {
        alert("Please enter a valid 10-digit mobile number");
        return false;
    }
    if (dob == "") {
        alert("Please select your date of birth");
        return false;
    }
    if (city == "") {
        alert("Please select your city");
        return false;
    }
    if (state == "") {
        alert("Please select your state");
        return false;
    }
    if (address == "") {
        alert("Please enter your address");
        return false;
    }
    alert("Linked Successfully!");
    return false;
}
