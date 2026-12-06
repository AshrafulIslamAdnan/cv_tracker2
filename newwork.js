let jobs = [
    {
        number: 1,
        companyName:"Mobile First Corp",
        info : "Remote • Full-time • $130,000 - $175,000",
        moreInfo : "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.",
        state: "all"
    },
    {
    number: 2,
    companyName: "PixelCraft Studios",
    info: "New York, NY • Full-time • $90,000 - $130,000",
    moreInfo: "Develop responsive web applications using React and modern JavaScript. Collaborate with designers to create engaging user experiences.",
    state: "all"
},
{
    number: 3,
    companyName: "CloudNova Technologies",
    info: "Austin, TX • Full-time • $100,000 - $145,000",
    moreInfo: "Build scalable backend systems using Node.js and Express. Manage databases and develop secure REST APIs.",
    state: "all"
},
{
    number: 4,
    companyName: "BrightPath Solutions",
    info: "Chicago, IL • Remote • $75,000 - $110,000",
    moreInfo: "Create user-friendly interfaces and interactive prototypes. Work closely with developers to improve product usability.",
    state: "all"
},
{
    number: 5,
    companyName: "CodeNest Labs",
    info: "Seattle, WA • Full-time • $110,000 - $155,000",
    moreInfo: "Develop full-stack web applications using React, Node.js and MongoDB. Maintain existing systems and introduce new features.",
    state: "all"
},
{
    number: 6,
    companyName: "DataSphere Analytics",
    info: "Boston, MA • Part-time • $65,000 - $95,000",
    moreInfo: "Analyse business datasets, create interactive dashboards and generate reports to support data-driven decisions.",
    state: "all"
},
{
    number: 7,
    companyName: "CyberShield Systems",
    info: "Washington, DC • Full-time • $95,000 - $140,000",
    moreInfo: "Monitor network security, identify potential vulnerabilities and implement cybersecurity solutions to protect sensitive data.",
    state: "all"
},
{
    number: 8,
    companyName: "MotionPixel Media",
    info: "Miami, FL • Contract • $55,000 - $85,000",
    moreInfo: "Design creative marketing materials, brand identities and digital illustrations for clients across different industries.",
    state: "all"
}
];

let activeState = "all";

const btnstatus = {
    all:{text:"not applied",cls:"btn"},
    Interview:{text:"Interview",cls:"btn btn-success"},
    Reject:{text:"Reject",cls:"btn btn-error"}
}

function create_card(job){
    const jobstate = btnstatus[job.state];
    return `
    <div id="${job.number}" class="bg-base-100 p-4 my-3 rounded-xl flex flex-col gap-3 job-card">
            <div class="flex justify-between items-center">
                <div>
                    <h1 class="text-xl font-bold">${job.companyName}</h1>
                    <p class="opacity-45">${job.info}</p>
                </div>

                <div class="delete_btn">
                    <i class="fa-solid fa-trash-can"></i>
                </div>

            </div>

           
            <p class="${jobstate.cls} w-32">${jobstate.text}</p>
            <p class="opacity-45">${job.moreInfo}</p>
            <div class="flex gap-3">
                <button class="btn btn-success interview_btn">Interview</button>
                <button class="btn btn-error reject_btn">Reject</button>

            </div>
        </div>
    `;
}

function updation (){
    const totalall = jobs.length;
    const totalint = jobs.filter((job)=>job.state=="Interview").length;
    const totalrej = jobs.filter((job)=>job.state=="Reject").length;

    document.querySelectorAll(".allcount").forEach((count)=>count.textContent = totalall);
    document.querySelector(".intcount").textContent = totalint;
    document.querySelector(".rejcount").textContent = totalrej;
}
function render(){
    let visible;
    if(activeState=="all"){
        visible = jobs;
    }
    else{
        visible = jobs.filter((job)=>job.state==activeState);
    }
    
    document.getElementById("container").innerHTML = visible.map(create_card).join("");
    document.getElementById("empty").classList.toggle("hidden",visible.length>0);

    updation();
}

document.getElementById("allbtn").addEventListener("click",()=>{
         activeState = "all";
         render();
})
document.getElementById("allint").addEventListener("click",()=>{
         activeState = "Interview";
         render();
})
document.getElementById("allrej").addEventListener("click",()=>{
         activeState = "Reject";
         render();
})

document.getElementById("container").addEventListener("click",(but)=>
{   
    let card;
   if(but.target.closest(".delete_btn")){
        card = but.target.closest(".job-card");
    }
    else if(but.target.closest(".interview_btn")||but.target.closest(".reject_btn")){
          card = but.target.closest(".job-card");
    }
    else{
        return ;
    }

    let ID = Number(card.id);
    if(but.target.closest(".delete_btn")){
        jobs = jobs.filter((j)=>j.number!==ID);
    }

   else if(but.target.closest(".interview_btn")){
        let job = jobs.find((j)=>j.number==ID);
        job.state = "Interview";

    }
     else if(but.target.closest(".reject_btn")){
        let job = jobs.find((j)=>j.number==ID);
        job.state = "Reject";

    }
    render();
   
}
)



render();



