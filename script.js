document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;

alert("Thank you "+name+"! Your message has been sent successfully.");

this.reset();

});