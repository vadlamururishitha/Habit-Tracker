let habits = JSON.parse(localStorage.getItem("habits")) || [];

const input = document.getElementById("habitInput");

const addBtn = document.getElementById("addBtn");

const habitList = document.getElementById("habitList");

addBtn.onclick = () => {

const name = input.value.trim();

if(name==="") return;

habits.push({

name,

days:Array(30).fill(false)

});

input.value="";

save();

render();

};

function save(){

localStorage.setItem("habits",JSON.stringify(habits));

}

function render(){

habitList.innerHTML="";

habits.forEach((habit,index)=>{

const card=document.createElement("div");

card.className="habit";

let completed=habit.days.filter(d=>d).length;

let percent=(completed/30)*100;

let streak=calculateStreak(habit.days);

card.innerHTML=`

<div class="header">

<h2>${habit.name}</h2>

<button class="delete" onclick="deleteHabit(${index})">

Delete

</button>

</div>

<div class="calendar">

${habit.days.map((d,i)=>`

<div

class="day ${d?'completed':''}"

onclick="toggleDay(${index},${i})"

>

${i+1}

</div>

`).join("")}

</div>

<div class="progress">

Progress

<div class="bar">

<div class="fill" style="width:${percent}%"></div>

</div>

${completed}/30 Days

</div>

<div class="stats">

    <div class="stat-card current">
        <span class="icon">🔥</span>
        <div>
            <h4>Current Streak</h4>
            <p>${streak} Days</p>
        </div>
    </div>

    <div class="stat-card longest">
        <span class="icon">🏆</span>
        <div>
            <h4>Longest Streak</h4>
            <p>${calculateLongestStreak(habit.days)} Days</p>
        </div>
    </div>

</div>

`;

habitList.appendChild(card);

});

}

function toggleDay(habitIndex,day){

habits[habitIndex].days[day]=

!habits[habitIndex].days[day];

save();

render();

}

function deleteHabit(index){

habits.splice(index,1);

save();

render();

}

function calculateStreak(days){

let streak=0;

for(let i=days.length-1;i>=0;i--){

if(days[i]){

streak++;

}else{

break;

}

}

return streak;

}

render();
function calculateLongestStreak(days){

let longest = 0;
let current = 0;

for(let i=0;i<days.length;i++){

    if(days[i]){

        current++;

        if(current>longest){
            longest=current;
        }

    }else{

        current=0;

    }

}

return longest;

}