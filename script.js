alert("Welcome to the User Profile System")
let name = prompt("enter your Full Name:")
let age = prompt("enter your Age:");
let email = prompt("enter your Email:");
let num2 = prompt("enter your City:");

// ###############################################
if (name) {
    document.write(`Welcome, ${name}<br><br><hr>`)     
}
else{
    document.write(`Please enter your name.<br><br><hr>`) 
}

// ##################################################
function data(name, age){
    document.write(`Name: ${name}`);
    if (age) {
    document.write(`Age: ${age}<br><hr>`)     
    }
    else{
    document.write(`Age: Not Provided.<br><hr>`) 
    }
}
data(name + "<br><br>" ,age)

// ##################################################
function ema(email){
    if (email) {
        document.write(`Email: ${email}<br><br><hr>`)     
    }
    else{
        document.write(`Email: Not Provided.<br><br><hr>`) 
    }
}
ema(email)

// ##################################################
function cit(num2){
    if (num2) {
        document.write(`City: ${num2}<br><br><hr>`)     
    }
    else{
        document.write(`City: Not Provided.<br><br><hr>`) 
    }
}
cit(num2)

// ##################################################
function na(name){
    if (name) {
        document.write(`Name: ${name} <br><br>`)     
    }
    else{
        document.write(`Name: False <br><br>`) 
    }
}
na(name)
function ag(age){
    if (age) {
    document.write(`Age: ${age}<br><br>`)     
    }
    else{
    document.write(`Age: False.<br><br>`) 
    }
}
ag(age)
function em(email){
    if (email) {
        document.write(`Email: ${email} <br><br>`)     
    }
    else{
        document.write(`Email: False <br><br>`) 
    }
}
em(email)
function ct(num2){
    if (num2) {
        document.write(`City: ${num2} <br><br><hr>`)     
    }
    else{
        document.write(`City: False <br><hr>`) 
    }
}
ct(num2)
// document.write(`Name: ${name} <br><br>`)
// document.write(`Age: ${age}<br><br>`)
// document.write(`Email: ${email}<br><br>`)
// document.write(`City:${num2}<br><br><hr>`)

// ##################################################
function first(name){
    document.write(`hello ${name}<br><br><hr>`);
}
function second(callback){
    callback(name)
}
second(first)

// ##################################################
function chek(age){
    if (age) {
    document.write(`Age: ${age}<br><br>`)     
    }
    else{
    document.write(`Age: False.<br><br>`) 
    }
}
chek(age)