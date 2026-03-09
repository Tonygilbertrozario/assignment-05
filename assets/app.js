const API =
"https://phi-lab-server.vercel.app/api/v1/lab/issues"

let allIssues = []



function login(){

const user =
document.getElementById("username").value

const pass =
document.getElementById("password").value

if(user === "admin" && pass === "admin123"){

document.getElementById("loginPage").classList.add("hidden")
document.getElementById("mainPage").classList.remove("hidden")

loadIssues()

}else{

alert("Invalid credentials")

}

}



async function loadIssues(){

document.getElementById("loader").classList.remove("hidden")

const res = await fetch(API)

const data = await res.json()

allIssues = data.data

displayIssues(allIssues)

updateCount(allIssues)

document.getElementById("loader").classList.add("hidden")

}



function updateCount(list){

document.getElementById("issueCount").innerText = list.length

}



function displayIssues(issues){

const container =
document.getElementById("issueContainer")

container.innerHTML = ""

issues.forEach(issue => {

const card =
document.createElement("div")

card.className =
`bg-white rounded shadow p-4 cursor-pointer border-t-4 ${
issue.status === "open"
? "border-green-500"
: "border-purple-500"
}`



const title =
document.createElement("h3")

title.className = "font-bold mb-2"

title.innerText = issue.title



const desc =
document.createElement("p")

desc.className = "text-sm text-gray-600 mb-2"

desc.innerText =
issue.description.slice(0,80)



const status =
document.createElement("p")

status.className = "text-xs"

status.innerText =
"Status: " + issue.status



const author =
document.createElement("p")

author.className = "text-xs"

author.innerText =
"Author: " + issue.author



const priority =
document.createElement("p")

priority.className = "text-xs"

priority.innerText =
"Priority: " + issue.priority



const label =
document.createElement("p")

label.className = "text-xs"

label.innerText =
"Label: " + issue.label



const date =
document.createElement("p")

date.className = "text-xs text-gray-400"

date.innerText =
issue.createdAt



card.appendChild(title)
card.appendChild(desc)
card.appendChild(status)
card.appendChild(author)
card.appendChild(priority)
card.appendChild(label)
card.appendChild(date)



card.addEventListener("click", () => {

openModal(issue.id)

})

container.appendChild(card)

})

}



function filterIssues(type){

setActive(type)

let filtered = allIssues

if(type === "open"){

filtered =
allIssues.filter(i => i.status === "open")

}

if(type === "closed"){

filtered =
allIssues.filter(i => i.status === "closed")

}

displayIssues(filtered)

updateCount(filtered)

}



function setActive(type){

document.getElementById("allBtn").classList.remove("btn-primary")
document.getElementById("openBtn").classList.remove("btn-primary")
document.getElementById("closedBtn").classList.remove("btn-primary")

if(type === "all")
document.getElementById("allBtn").classList.add("btn-primary")

if(type === "open")
document.getElementById("openBtn").classList.add("btn-primary")

if(type === "closed")
document.getElementById("closedBtn").classList.add("btn-primary")

}



async function searchIssue(){

const text =
document.getElementById("searchInput").value

const res = await fetch(
`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`
)

const data = await res.json()

displayIssues(data.data)

updateCount(data.data)

}



async function openModal(id){

const res = await fetch(
`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
)

const data = await res.json()

const issue = data.data

document.getElementById("modalTitle").innerText = issue.title
document.getElementById("modalDesc").innerText = issue.description
document.getElementById("modalAuthor").innerText = "Author: " + issue.author
document.getElementById("modalPriority").innerText = "Priority: " + issue.priority
document.getElementById("modalLabel").innerText = "Label: " + issue.label
document.getElementById("modalDate").innerText = "Created: " + issue.createdAt

document.getElementById("issueModal").showModal()

}



function closeModal(){

document.getElementById("issueModal").close()

}