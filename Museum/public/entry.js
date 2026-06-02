window.addEventListener("load",addListener)


let title=""
let body=""
let entry
let Lookatentry
function addListener()
{
document.getElementById("btnsave").addEventListener("click",SaveEntry)

document.getElementById("btnback").addEventListener("click",Home)

Lookatentry = localStorage.getItem("Entry");
if (Lookatentry=="yes"){
	
	Lookatentry="no"
	localStorage.setItem("Entry",Lookatentry);

	loadEntry()

}


}

function SaveEntry(){
	document.getElementById("txttitle").disabled=true
	document.getElementById("txtinput").disabled=true
	
	title= document.getElementById("txttitle").value
	body= document.getElementById("txtinput").value
	let count = localStorage.getItem("entryCount") || 0;
	
	count++

	localStorage.setItem("Title"+count,title);
	
	localStorage.setItem("Body"+count,body);

	entry="yes"
	
	localStorage.setItem("Newentry",entry);
	
	localStorage.setItem("entryCount",count);

	window.location.href="Museum.html"
	
}

function Home(){
		window.location.href="Museum.html"

}
function loadEntry()
{
  let i = localStorage.getItem("currentEntry")

  if (i) {
    let title = localStorage.getItem("Title" + i)
    let body = localStorage.getItem("Body" + i)

    document.getElementById("txttitle").value = title 
    document.getElementById("txtinput").value = body

    document.getElementById("txttitle").disabled = true
    document.getElementById("txtinput").disabled = true
  }
}
	
