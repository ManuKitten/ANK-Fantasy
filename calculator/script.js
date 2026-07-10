function createPlayer(ratingn) {
    const player = document.createElement("div");
    const img = document.createElement("img");
    img.src = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_640.png";
    img.width = 30;
    img.style.borderRadius = "15px";
    player.appendChild(img);
    const rating = document.createElement("p");
    rating.style = "font-family: oxygen; color: white;"
    rating.textContent = ratingn;
    player.appendChild(rating);
    return player;
}

const inputTeamL = {
    "lineup1": {
        "goalkeeper": [85] ,
        "defender" : [86 , 91 , 86] ,
        "midfielder": [94 , 90 , 86 , 86 , 93] ,
        "attacker": [91 , 87]
    },
    "lineup2": {
        "goalkeeper": [89] ,
        "defender" : [87 , 91 , 87] ,
        "midfielder": [91 , 87 , 85 , 89] ,
        "attacker": [91 , 87 , 89]
    }
}

const team1 = document.getElementById("team1");
const l1 = inputTeamL.lineup1;
const team1formation = [l1.goalkeeper.length, l1.defender.length, l1.midfielder.length, l1.attacker.length];
for (let i = 0; i < 4; i++) {
    const div = document.createElement("div");
    div.style.gridTemplateColumns = `repeat(${team1formation[i]}, 1fr)`;
    div.className = "lineGrid";
    for (let j = 0; j < team1formation[i]; j++) {
        div.appendChild(createPlayer(l1[["goalkeeper","defender","midfielder","attacker"][i]][j]));
    }
    team1.appendChild(div);
}

const team2 = document.getElementById("team2");
const l2 = inputTeamL.lineup2;
const team2formation = [l2.attacker.length, l2.midfielder.length, l2.defender.length, l2.goalkeeper.length];
for (let i = 0; i < 4; i++) {
    const div = document.createElement("div");
    div.style.gridTemplateColumns = `repeat(${team2formation[i]}, 1fr)`;
    div.className = "lineGrid";
    for (let j = 0; j < team2formation[i]; j++) {
        div.appendChild(createPlayer(l2[["goalkeeper","defender","midfielder","attacker"][3 - i]][j]));
    }
    team2.appendChild(div);
}

let final1 = 1;
let final2 = 1;

const calculateWeights = document.getElementById("calculateWeights");
calculateWeights.addEventListener("click", function(){
    const inputTeam = document.getElementById("inputTeam");
    const weights = document.getElementById("weights");

    //const inputTeamL = JSON.parse(inputTeam.value)
    const lineup1 = inputTeamL["lineup1"];
    const lineup2 = inputTeamL["lineup2"];

    let team1Coef = 0
    for (const position in lineup1) {
        lineup1[position].forEach(rating => {
            team1Coef += rating;
        })
    }

    let team2Coef = 0
    for (const position in lineup2) {
        lineup2[position].forEach(rating => {
            team2Coef += rating;
        })
    }

    weights.textContent = `${team1Coef} vs ${team2Coef}`

    const form1 = `${l1.defender.length}${l1.midfielder.length}${l1.attacker.length}`;
    const form2 = `${l2.defender.length}${l2.midfielder.length}${l2.attacker.length}`;

    const finalWeights = document.getElementById("finalWeights");

    fetch("./probabilities.json").then(response => response.json()).then(probabilities => {
        const mult1 = probabilities[form1][form2];
        const mult2 = probabilities[form2][form1];
        final1 = team1Coef*mult1;
        final2 = team2Coef*mult2
        finalWeights.textContent = `${final1} vs ${final2}`
    })
})

const playMatch = document.getElementById("playMatch");
const eventsDiv = document.getElementById("eventsDiv");
let goals1 = 0;
let goals2 = 0;
playMatch.addEventListener("click", function(){
    // goals1 = 0;
    // goals2 = 0;
    for (let i = 0; i < 93 + Math.floor(Math.random() * 5); i++) {
        const c = Math.random();
        if (c < 0.03011111) {
            if (c < 0.0311111 * final1 / (final1 + final2)) {
                eventsDiv.innerHTML += `<p>[${i+1}] &#9917;MARIO Itsa goal</p>`
                goals1++;
            } else {
                eventsDiv.innerHTML += `<p>[${i+1}] &#9917;LUIGI Itsa goal</p>`
                goals2++;
            }
        } else if (c < 0.07922222) {
            if (c < 0.039611111) {
                eventsDiv.innerHTML += `<p>[${i+1}] MARIO yelou</p>`
            } else {
                eventsDiv.innerHTML += `<p>[${i+1}] LUIGI yelou</p>`
            }
        } else {
            eventsDiv.innerHTML+= `<p>[${i+1}] .</p>`
        }
    }
    document.getElementById("finalScore").textContent = `${goals1} - ${goals2}`
})