window.addEventListener("load",addListener)

let user=""
let password=""

let answer=""

let question=""

function addListener()
{
document.getElementById("btnsignup").addEventListener("click",Signup)

document.getElementById("btnsignup").addEventListener("click",Signup)


}
 
function Signup(){
	user = document.getElementById("txtuser").value
	
	password = document.getElementById("txtpassword").value
	
	question= document.getElementById("txtquestion").value
	
	answer= document.getElementById("txtanswer").value
	
	
		
	localStorage.setItem("username", user);
    localStorage.setItem("password", password);
    localStorage.setItem("question", question);
    localStorage.setItem("answer", answer);
    
	window.location.href="Login.html"
}
