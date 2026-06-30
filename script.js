const form=document.getElementById("studentForm");
const list=document.getElementById("studentList");
const count=document.getElementById("count");
const search=document.getElementById("search");

let editRow=null;

form.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
const course=document.getElementById("course").value;

if(editRow){

editRow.cells[0].innerText=name;
editRow.cells[1].innerText=email;
editRow.cells[2].innerText=course;

editRow=null;

}else{

const row=list.insertRow();

row.insertCell(0).innerText=name;
row.insertCell(1).innerText=email;
row.insertCell(2).innerText=course;

const action=row.insertCell(3);

action.innerHTML=`
<button class="edit">Edit</button>
<button class="delete">Delete</button>
`;

}

updateCount();

form.reset();

});

list.addEventListener("click",function(e){

const row=e.target.parentElement.parentElement;

if(e.target.classList.contains("delete")){

row.remove();
updateCount();

}

if(e.target.classList.contains("edit")){

document.getElementById("name").value=row.cells[0].innerText;
document.getElementById("email").value=row.cells[1].innerText;
document.getElementById("course").value=row.cells[2].innerText;

editRow=row;

}

});

function updateCount(){

count.innerText=list.rows.length;

}

search.addEventListener("keyup",function(){

const value=this.value.toLowerCase();

Array.from(list.rows).forEach(row=>{

const text=row.innerText.toLowerCase();

row.style.display=text.includes(value)?"":"none";

});

});