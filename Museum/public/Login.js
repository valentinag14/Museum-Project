window.addEventListener("load",addListener)

let user=""
let password=""

let ruser=""
let rpassword=""


function addListener()
{
document.getElementById("btnlogin").addEventListener("click",Login)


}
 


 
function Login(){
	ruser = document.getElementById("txtuser").value
	rpassword = document.getElementById("txtpassword").value


	 user= localStorage.getItem("username")
	 password=localStorage.getItem("password")
	 
	if(ruser !=user || rpassword !=password){
		alert("Wrong inputs!")
		return;
}
	else{
		alert("You are loged in")
	}
	window.location.href="Museum.html"

}

