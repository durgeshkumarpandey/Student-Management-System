function addStudent(){

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;

    let table = document.getElementById("studentTable");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = roll;
    row.insertCell(2).innerHTML = course;

    let actionCell = row.insertCell(3);

    actionCell.innerHTML =
    '<button onclick="this.parentElement.parentElement.remove()">Delete</button>';
}
function searchStudent(){
    console.log("search working");
    let input=document.getElementById("searchInput").value.toLowerCase();
let rows = document.getElementById("studentTable").getElementsByTagName("tr");
for(let i = 0; i <rows.length;i++){
    let name = rows[i].cells[0].innerHTML.toLowerCase();
    if(name.includes(input)){
        rows[i].style.display ="";
    } else{
        rows [i].style.display = "none";
    }
    
    }
}
