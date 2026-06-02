window.addEventListener("load",addListener)

let user=""

let ruser=""

let answer=""

let ranswer=""

let question=""

let password=""

let newpassword=""

function addListener()
{
document.getElementById("btnuser").addEventListener("click",Username)

document.getElementById("btnquestion").addEventListener("click",Question)

document.getElementById("btnreset").addEventListener("click",Reset)

document.getElementById("txtmessage").disabled = true;
document.getElementById("txtnewpass").disabled = true;

document.getElementById("btnquestion").disabled = true;
document.getElementById("btnreset").disabled = true;


}

function Username(){
	
	 user=localStorage.getItem("username")
	 
	 ruser = document.getElementById("txtuser").value

	 if (user == ruser){
	 	question=localStorage.getItem("question")
	 	document.getElementById("lblmessage").innerText = (question + ":")
	 	document.getElementById("txtmessage").disabled = false;
	 	document.getElementById("btnquestion").disabled = false;
	 	
	 	document.getElementById("txtuser").disabled = true;
	 	document.getElementById("btnuser").disabled = true;


	 }
	 else{
		 alert("Wrong username")
		 document.getElementById("txtuser").value= "";
		 return;
	 }
	 
}	 
function Question(){

	 answer=localStorage.getItem("answer")
	 ranswer = document.getElementById("txtmessage").value
	 
	 if (answer == ranswer){
	 	document.getElementById("txtmessage").disabled = true;
	 	document.getElementById("btnquestion").disabled = true;
	 	
	 	document.getElementById("txtnewpass").disabled = false;
	 	document.getElementById("btnreset").disabled = false;


	 }
	 else{
		 alert("Wrong answer!")
		 document.getElementById("txtmessage").value= "";
		 return;
	 }

	}

function Reset(){
	password=localStorage.getItem("password")
	newpassword= document.getElementById("txtnewpass").value
	
	password=newpassword
	localStorage.setItem("password", password);
	window.location.href="Login.html"

	
}