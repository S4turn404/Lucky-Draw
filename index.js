function check() {
    var email = document.getElementById("email").value;
    var number_input =  document.getElementById("number_val").value;
    var name = document.getElementById("name").value


if (name == "") {
    document.getElementById("name_error").innerHTML = "Please enter a valid name"
}

else {
    document.getElementById("name_error").innerHTML = ""
}

if (email == "") {
    document.getElementById("email_error").innerHTML = "Please enter a valid email"
}

else {
    document.getElementById("email_error").innerHTML =""
}









}

