document.getElementById("registrationForm").addEventListener("submit", function(event){

    event.preventDefault();

    let studentId = document.getElementById("studentId").value.trim();
    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    const phonePattern = /^[0-9]{10}$/;

    if(studentId === ""){
        alert("Student ID is required.");
        return;
    }

    if(firstName === "" || lastName === ""){
        alert("Enter First Name and Last Name.");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Enter a valid Email.");
        return;
    }

    if(!phonePattern.test(phone)){
        alert("Phone Number must contain exactly 10 digits.");
        return;
    }

    if(password.length < 6){
        alert("Password must be at least 6 characters.");
        return;
    }

    if(password !== confirmPassword){
        alert("Passwords do not match.");
        return;
    }

    alert("Student Registered Successfully!");

    document.getElementById("registrationForm").reset();

});
