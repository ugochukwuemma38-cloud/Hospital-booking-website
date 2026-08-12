const patientForm = document.getElementById("patientform");

const fullName = document.getElementById("fullname");
const fullnameError = document.getElementById("fullnameError");

const email = document.getElementById("useremail");
const emailError = document.getElementById("emailError");

const preferedDate = document.getElementById("prefereddate");
const dateError = document.getElementById("dateError");

const phoneData = document.getElementById("phone");
const phoneError = document.getElementById("phoneError");


const departmentData = document.getElementById("department");
const departmentError = document.getElementById("departmentError");


const preferedtimeData= document.getElementById("preferedtime");
const timeError = document.getElementById("timeError");

const reasonforvisitData = document.getElementById("reasonforvisit");
const visitError = document.getElementById("visitError");


const successSent = document.getElementById("successmessage");







patientForm.addEventListener("submit", function(event){


    event.preventDefault();


    let isValid = true;


    fullnameError.textContent="";
    emailError.textContent="";
    dateError.textContent="";
    phoneError.textContent="";
    departmentError.textContent="";
    timeError.textContent="";
    visitError.textContent="";
    successSent.textContent="";



    const fullnameValue = fullname.value.trim();
    const emailValue = useremail.value.trim();
    const dateValue = prefereddate.value;
    const phoneValue = phone.value.trim();
    const departmentValue = department.value.trim();
    const timeValue = preferedtime.value;
    const visitValue = reasonforvisit.value.trim();





    if(fullnameValue ===""){
fullnameError.textContent = "These field is required";
      isValid = false

    }


    if(emailValue ===""){
        emailError.textContent = "These field is required"
        isValid = false
    }


    if(dateValue ===""){
        dateError.textContent = "These field is required"
        isValid = false
    }

    if(phoneValue ===""){
        phoneError.textContent = "These field is required"
        isValid = false
    }


    if(departmentValue===""){
        departmentError.textContent = "These field is required"
        isValid = false
    }


    if(timeValue ===""){

        timeError.textContent = "These field is required"
        isValid = false
    }


    if(visitValue ===""){
        visitError.textContent = "These field is required"
        isValid = false
    }


    if(isValid){

            successSent.innerHTML =  `
        <p>Your appointment request has been received successfully.</p>
        <p>We’ll contact you to confirm it.</p>
    `;
    patientForm.reset();

    }


});




