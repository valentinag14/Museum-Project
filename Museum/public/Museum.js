window.addEventListener("load", addListener);

let entry;

function addListener() {
    document.getElementById("btnCreate").addEventListener("click", Create);
	button()
}

function Create() {
    window.location.href = "Entry.html";  
}

function button() {
    let container = document.getElementById("buttonContainer");
    container.innerHTML = "";
    let count = localStorage.getItem("entryCount") || 0;
    for (let i = 1; i <= count; i++) {
        let title = localStorage.getItem("Title" + i);
        if (title) {
            let btn = document.createElement("button");
            btn.innerHTML = title;
            btn.addEventListener("click", function () {
                loadEntry(i);
            });
            container.appendChild(btn);
        }
    }
}

function loadEntry(i) {
    localStorage.setItem("currentEntry", i); 
    window.location.href = "Read.html";     
}
