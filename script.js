// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
                .scrollIntoView({ behavior: "smooth" });
    });
});

// Card animation on scroll
const cards = document.querySelectorAll(".scroll-card");

const showCardsOnScroll = () => {
    const triggerBottom = window.innerHeight / 1.2;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < triggerBottom){
            card.classList.add("show");
        }
    });
};

window.addEventListener("scroll", showCardsOnScroll);
window.addEventListener("load", showCardsOnScroll);

// chart.html

// ===== Demo Data =====
const user = { age: 23, height: 165 };
const logs = [
    {breakfast:true, lunch:true, dinner:false, weight:45},
    {breakfast:true, lunch:false, dinner:true, weight:46},
    {breakfast:true, lunch:true, dinner:true, weight:46.5},
    {breakfast:false, lunch:true, dinner:true, weight:47},
    {breakfast:true, lunch:true, dinner:true, weight:47.5},
    {breakfast:true, lunch:true, dinner:true, weight:48},
    {breakfast:true, lunch:false, dinner:true, weight:48.5},
];

// ===== BMI =====
let latestWeight = logs[logs.length-1].weight;
let heightMeter = user.height / 100;
let bmi = latestWeight / (heightMeter*heightMeter);

let category = "";
if(bmi < 18.5) category="အလွန်ပိန်";
else if(bmi < 24.9) category="ပုံမှန်";
else if(bmi < 29.9) category="အနည်းငယ်၀";
else category="အ၀လွန်";

document.getElementById("bmiSection").innerHTML = `
    <h5 class="text-center mb-2">သင်၏ BMI - ${bmi.toFixed(2)} (${category})</h5>
    <p class="text-center mb-1">အသက် - ${user.age}</p>
    <p class="text-center mb-1">အရပ် - ${user.height} cm</p>
    <p class="text-center mb-0">ကိုယ်အလေးချိန် - ${latestWeight} kg</p>
`;

// ===== Table =====
const tableBody = document.getElementById("dietTable");
let visibleCount = 5;

function renderTable(){
    tableBody.innerHTML="";
    logs.slice(0,visibleCount).forEach((log,index)=>{
        tableBody.innerHTML += `
            <tr>
                <td>${index+1}</td>
                <td>${log.breakfast ? "စားပြီး" : "မစားရသေး"}</td>
                <td>${log.lunch ? "စားပြီး" : "မစားရသေး"}</td>
                <td>${log.dinner ? "စားပြီး" : "မစားရသေး"}</td>
                <td>${log.weight}</td>
            </tr>
        `;
    });
}

renderTable();

document.getElementById("seeMoreBtn").onclick = function(){
    visibleCount +=5;
    renderTable();
    if(visibleCount >= logs.length){
        this.style.display="none";
    }
}

// ===== Charts =====
const labels = logs.map((_,i)=>`Day ${i+1}`);
const weights = logs.map(log=>log.weight);

new Chart(document.getElementById('barChart'),{
    type:'bar',
    data:{
        labels:labels,
        datasets:[{
            label:'Weight (kg)',
            data:weights,
            backgroundColor:'rgba(75,192,192,0.7)'
        }]
    }
});

let breakfastCount = logs.filter(l=>l.breakfast).length;
let lunchCount = logs.filter(l=>l.lunch).length;
let dinnerCount = logs.filter(l=>l.dinner).length;

new Chart(document.getElementById('pieChart'),{
    type:'pie',
    data:{
        labels:['မနက်စာ','နေ့လယ်စာ','ညစာ'],
        datasets:[{
            data:[breakfastCount,lunchCount,dinnerCount],
            backgroundColor:['#36a2eb','#ffcd56','#ff6384']
        }]
    }
});

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
                .scrollIntoView({ behavior: "smooth" });
    });
});

// // ===== Scroll Animation for cards =====
// const cards = document.querySelectorAll(".scroll-card");
// const showCardsOnScroll = () => {
//     const triggerBottom = window.innerHeight / 1.2;
//     cards.forEach(card => {
//         const cardTop = card.getBoundingClientRect().top;
//         if(cardTop < triggerBottom){
//             card.classList.add("show");
//         }
//     });
// };
// window.addEventListener("scroll", showCardsOnScroll);
// window.addEventListener("load", showCardsOnScroll);

// detail.html

// ===== Demo Data =====
const meal = {
    meal_time: "မနက်စာ",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
    note: "အာဟာရပြည့်စုံစေသော မနက်စာအစီအစဉ်"
};

const energyFood = {
    name: "ထမင်း",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
    calories: 200,
    protein: 4,
    carbs: 45,
    fat: 1,
    description: "အင်အားပေးသော ကာဗိုဟိုက်ဒရိတ်များပါဝင်သည်။"
};

const bodyFood = {
    name: "ကြက်သား",
    image: "https://images.unsplash.com/photo-1604908554168-cc9d2c2d2f1d",
    calories: 250,
    protein: 30,
    description: "ပရိုတိန်းဓာတ်များစွာပါဝင်သည်။"
};

const protectiveFood = {
    name: "ပန်းသီး",
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce",
    calories: 95,
    fiber: 4,
    sugar: 19,
    vitamin: "Vitamin C",
    minerals: "Potassium",
    description: "ရောဂါကာကွယ်ပေးသော အမျှင်ဓာတ်များပါဝင်သည်။"
};

// ===== Render Function =====
function createFoodCard(food, extraBadges="") {
    return `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="card-body">
                <h5 class="mb-2">${food.name}</h5>
                <div class="d-flex flex-wrap gap-2 mb-2">
                    <div class="badge bg-primary p-2">ကယ်လိုရီ: ${food.calories}</div>
                    ${food.protein ? `<div class="badge bg-success p-2">ပရိုတိန်း: ${food.protein}g</div>` : ""}
                    ${extraBadges}
                </div>
                <p class="text-muted small mb-0">${food.description}</p>
            </div>
        </div>
    `;
}

// Render Meal Content
document.getElementById("mealContent").innerHTML = `
    <img src="${meal.image}" class="meal-img mb-3" alt="${meal.meal_time}">
    <h4 class="text-center text-primary mb-3">${meal.meal_time}</h4>
    <p><strong>မှတ်ချက်:</strong> ${meal.note}</p>

    ${createFoodCard(energyFood,
        `<div class="badge bg-warning text-dark p-2">ကာဗိုဟိုက်ဒရိတ်: ${energyFood.carbs}g</div>
         <div class="badge bg-danger p-2">အဆီ: ${energyFood.fat}g</div>`)}
    ${createFoodCard(bodyFood)}
    ${createFoodCard(protectiveFood,
        `<div class="badge bg-info p-2">အမျှင်ဓာတ်: ${protectiveFood.fiber}g</div>
         <div class="badge bg-warning text-dark p-2">သကြား: ${protectiveFood.sugar}g</div>
         <div class="badge bg-success p-2">ဗီတာမင်: ${protectiveFood.vitamin}</div>
         <div class="badge bg-secondary p-2">သတ္တုဓာတု: ${protectiveFood.minerals}</div>`)}
`;