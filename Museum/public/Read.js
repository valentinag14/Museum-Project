window.addEventListener("load",addListener)


let title=""
let body=""
let entry
function addListener()
{

document.getElementById("btnback").addEventListener("click",Home)

	loadEntry()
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