let issues = []
let currentTab = "all"


function login(){

let user = document.getElementById("username").value
let pass = document.getElementById("password").value

if(user === "admin" && pass === "admin123"){

document.getElementById("loginPage").classList.add("hidden")
document.getElementById("mainPage").classList.remove("hidden")

loadIssues()

}else{

alert("Wrong credentials")

}

}



function loadIssues(){

document.getElementById("loader").classList.remove("hidden")

fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues")

.then(res => res.json())

.then(data => {

issues = data.data

displayIssues(issues)

document.getElementById("loader").classList.add("hidden")

})

}



function filterIssues(type){

currentTab = type

document.getElementById("allBtn").classList.remove("btn-primary")
document.getElementById("openBtn").classList.remove("btn-primary")
document.getElementById("closedBtn").classList.remove("btn-primary")

document.getElementById(type+"Btn").classList.add("btn-primary")

let filtered = issues

if(type !== "all"){

filtered = issues.filter(function(issue){

return issue.status === type

})

}

displayIssues(filtered)

}



function displayIssues(data){

let container = document.getElementById("issueContainer")

container.innerHTML = ""

document.getElementById("issueCount").innerText = data.length

data.forEach(function(issue){

let border = issue.status === "open"
? "border-t-4 border-green-500"
: "border-t-4 border-purple-500"

container.innerHTML += `

<div onclick="openModal(${issue.id})"
class="card bg-base-100 shadow ${border} cursor-pointer">

<div class="card-body">

<div class="flex justify-between items-center">

<div class="dropdown">
<div tabindex="0" class="badge badge-outline">
${issue.priority}
</div>

<ul tabindex="0"
class="dropdown-content menu bg-base-100 rounded-box w-32 p-2 shadow">

<li><a>High</a></li>
<li><a>Medium</a></li>
<li><a>Low</a></li>

</ul>
</div>

<img src="https://i.pravatar.cc/30"
class="w-7 h-7 rounded-full">

</div>

<h2 class="font-semibold text-sm mt-2">
${issue.title}
</h2>

<p class="text-xs text-gray-500 line-clamp-2">
${issue.description}
</p>

<div class="flex gap-2 mt-2">

<span class="badge badge-error badge-xs">
${issue.label}
</span>

</div>

<p class="text-xs text-gray-400 mt-2">
#${issue.author}
</p>

<p class="text-xs text-gray-400">
${issue.createdAt}
</p>

</div>

</div>

`

})

}



function openModal(id){

fetch("https://phi-lab-server.vercel.app/api/v1/lab/issue/" + id)

.then(res => res.json())

.then(data => {

let issue = data.data

document.getElementById("modalTitle").innerText = issue.title
document.getElementById("modalDesc").innerText = issue.description
document.getElementById("modalAuthor").innerText = "Assignee: " + issue.author
document.getElementById("modalPriority").innerText = "Priority: " + issue.priority
document.getElementById("modalLabel").innerText = "Label: " + issue.label
document.getElementById("modalStatus").innerText = "Status: " + issue.status
document.getElementById("modalDate").innerText = "Created: " + issue.createdAt

document.getElementById("issueModal").showModal()

})

}



function closeModal(){

document.getElementById("issueModal").close()

}



function searchIssue(){

let text = document.getElementById("searchInput").value

fetch("https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=" + text)

.then(res => res.json())

.then(data => {

displayIssues(data.data)

})

}