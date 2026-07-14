// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';
    }else{
        localStorage.setItem("theme","light");
        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';
    }

});
// hamburger Menu
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.querySelector(".sidebar");

menuBtn.addEventListener("click",()=>{

    sidebar.classList.toggle("show");

});
// side bar close when click outside
document.addEventListener("click",(e)=>{
    if(!sidebar.contains(e.target) && !menuBtn.contains(e.target)){
        sidebar.classList.remove("show");
    }
});
// Load Theme

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';
}

// Bar Chart

new Chart(document.getElementById("barChart"),{

    type:"bar",
    data:{
        labels:["Jan","Feb","Mar","Apr","May","Jun"],
        datasets:[{
            label:"Sales",
            data:[12,19,10,25,18,30],
            backgroundColor:[
                "#38bdf8",
                "#2563eb",
                "#14b8a6",
                "#f59e0b",
                "#8b5cf6",
                "#ef4444"
            ]
        }]
    },
    options:{
        responsive:true
    }
});

// Pie Chart

new Chart(document.getElementById("pieChart"),{
    type:"pie",
    data:{
        labels:["Desktop","Mobile","Tablet"],
        datasets:[{
            data:[60,30,10],
            backgroundColor:[
                "#38bdf8",
                "#14b8a6",
                "#f59e0b"
            ]
        }]
    },
    options:{
        responsive:true
    }
});