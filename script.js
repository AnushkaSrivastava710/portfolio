const projects=[
 {title:"Employee Attrition Prediction System",type:"AI/ML",symbol:"⌁",desc:"Built machine learning models to predict employee attrition, with workflows for data preparation, training and prediction.",tech:["Python","Machine Learning","Streamlit"]},
 {title:"LearnAble — Dyslexia-Friendly Study Website",type:"Web",symbol:"✳",desc:"A React front end with reusable components and a clear, readable interface designed for students with dyslexia.",tech:["React","UI Design","Accessibility"]},
 {title:"CampusTwin",type:"Web",symbol:"⌖",desc:"An interactive campus-map concept to help users navigate college blocks, labs, the canteen and other facilities.",tech:["React","SVG","Figma"]},
 {title:"CropSaarthi AI",type:"AI/ML",symbol:"⌘",desc:"A farmer-centric decision-support concept focused on agricultural market dynamics and crop-related insights.",tech:["React","AI","Data"]},
 {title:"AI Chatbot",type:"Python",symbol:"✧",desc:"Built a Python chatbot that interacts with users and answers queries with automated responses. · May 2025",tech:["Python","Chatbot"]},
 {title:"Bite N Bloom",type:"Python",symbol:"◈",desc:"A café management application with menu, billing and student-discount logic.",tech:["Python","Tkinter"]}
];
const cards=document.getElementById("cards");
function render(filter="All"){
 cards.replaceChildren();
 projects.filter(p=>filter==="All"||p.type===filter).forEach((p,i)=>{
  const card=document.createElement("article");card.className="project-card";
  const top=document.createElement("div");top.className="project-top";
  const number=document.createElement("span");number.className="project-number";number.textContent=`PROJECT / 0${projects.indexOf(p)+1}`;
  const symbol=document.createElement("span");symbol.className="project-symbol";symbol.textContent=p.symbol;top.append(number,symbol);
  const type=document.createElement("span");type.className="type-tag";type.textContent=p.type.toUpperCase();
  const title=document.createElement("h3");title.textContent=p.title;
  const desc=document.createElement("p");desc.textContent=p.desc;
  const tags=document.createElement("div");tags.className="project-tags";p.tech.forEach(t=>{const s=document.createElement("span");s.textContent=t;tags.append(s)});
  card.append(top,type,title,desc,tags);cards.append(card);
 });
}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.filter);
}));
const menu=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menu.addEventListener("click",()=>{nav.classList.toggle("open");menu.textContent=nav.classList.contains("open")?"✕":"☰"});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.textContent="☰"}));
render();
