// 1
document.getElementById("mainTitle").textContent =
  "Welcome to the DOM Laboratory";

// 2
const infos = document.getElementsByClassName("info");
for (let i = 0; i < infos.length; i++) {
  infos[i].style.color = "red";
}

// 3
const section1 = document.getElementById("section1");
const pTags = section1.getElementsByTagName("p");
for (let p of pTags) {
  p.style.backgroundColor = "lightblue";
}

// 4
document.querySelector("#section1 p").style.fontWeight = "bold";

// 5
document.querySelectorAll("#myList li").forEach(li => {
  li.style.border = "1px solid black";
});

// 6
document.querySelector("#myLink").textContent = "Visit Google";

// 7
document.querySelector(".card").style.backgroundColor = "orange";

// 8
document.querySelectorAll(".info")[1].style.fontSize = "20px";

// 9
const divs = document.getElementsByTagName("div");
for (let div of divs) {
  div.classList.add("highlight");
}

// 10
document.querySelector("#output h2").textContent = "DOM Output Area";


// 11
document.getElementById("p1").textContent =
  "This text was updated using textContent()";

// 12
document.getElementById("section2").innerHTML =
  '<a href="#">New Dynamic Link</a>';

// 13
const myLink = document.getElementById("myLink");
console.log(myLink.getAttribute("href"));

// 14
myLink.setAttribute("href", "https://example.com");

// 15
section1.style.backgroundColor = "green";
document.getElementById("section3").style.color = "blue";

// 16
section1.classList.add("highlight");

// 17
section1.classList.remove("highlight");

const output = document.getElementById("output");

// 18
const newP = document.createElement("p");
newP.textContent = "New Paragraph Created!";
output.appendChild(newP);

// 19
const newLi = document.createElement("li");
newLi.textContent = "Item D";
document.getElementById("myList").appendChild(newLi);

// 20
const newDiv = document.createElement("div");
newDiv.className = "card";
newDiv.textContent = "Dynamically Added Box";
document.body.appendChild(newDiv);

// 21
const itemX = document.createElement("li");
itemX.textContent = "Item X";
const itemB = document.querySelector("#myList li:nth-child(2)");
document.getElementById("myList").insertBefore(itemX, itemB);

// 22
const newPara = document.createElement("p");
newPara.textContent = "Inserted Paragraph";
section1.insertBefore(newPara, section1.firstElementChild);

// 23
const btn = document.createElement("button");
btn.textContent = "Alert";
btn.onclick = () => alert("Hello!");
document.getElementById("section4").appendChild(btn);

// 24
output.innerHTML += "<h2>Extra Output</h2>";

// 25
const p1Clone = document.getElementById("p1").cloneNode(true);
document.getElementById("section3").appendChild(p1Clone);


const myList = document.getElementById("myList");

// 26
myList.firstElementChild.remove();

// 27
document.getElementById("section4").remove();

// 28
myList.lastElementChild.remove();

// 29
document.getElementById("btnMsg").remove();

// 30
const replacedLi = document.createElement("li");
replacedLi.textContent = "Replaced Item";
myList.replaceChild(replacedLi, itemB);

// 31
const newH1 = document.createElement("h1");
newH1.textContent = "DOM Mastery in Progress";
document.getElementById("mainTitle").replaceWith(newH1);

// 32
document.querySelectorAll(".info").forEach(info => {
  const p = document.createElement("p");
  p.textContent = "Replaced Info Paragraph";
  info.replaceWith(p);
});

// 33
const newBtn = document.createElement("button");
newBtn.textContent = "Click Here";
document.getElementById("section2").replaceChildren(newBtn);

// 34
const outputCard = document.getElementById("output");
const newH2 = document.createElement("h2");
newH2.textContent = "Replaced Output Heading";
outputCard.replaceChild(newH2, outputCard.querySelector("h2"));


