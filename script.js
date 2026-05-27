
const btn1Element=document.getElementById("btn-1");
const btn2Element=document.getElementById("btn-2");


btn1Element.addEventListener("click",createProfile);

function createProfile(event){
   event.preventDefault();
     const nameElement=document.getElementById("name").value;
const numberElement=document.getElementById("number").value;
const mailElement=document.getElementById("mail").value;
const courseElement=document.getElementById("course").value;

     


document.getElementById("msg").innerHTML="Your Profile Created Successfully ✅";



}




btn2Element.addEventListener("click",showProfile)

function showProfile(event){


 event.preventDefault();

const nameElement=document.getElementById("name").value;
const numberElement=document.getElementById("number").value;
const mailElement=document.getElementById("mail").value;
const courseElement=document.getElementById("course").value;
const btn2Element=document.getElementById("btn-2");

     
  const divElement= document.querySelector(".show-profile");

  divElement.innerHTML=`
  <img src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
class="logo">
   <h2>Student Details</h2>
  
  <p id="para1">Name:${nameElement} </p>
<p id="para2">Roll No: ${numberElement}</p>
<p id="para3">Email: ${mailElement}</p>
<p id="para4">Course: ${courseElement}</p>
`;


}


