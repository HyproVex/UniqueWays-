const map_G = document.getElementById("map")

const StaminaBar = document.getElementById("staminabar")

const cutscene = document.getElementById("cutscene")

const height_map = 17
const wide_map = 17

let player_row = 8
let player_column = 8


let stamina = 0 


let cinnematic = true

// default map generation

function draw() {
    for (let i = 0; i < height_map; i++ ) {
        for (let j = 0; j < wide_map; j++) {
        const span = document.createElement("span");
            if (i == player_row && j == player_column) {
                span.textContent = "@";
                span.style.color = "orange";
                span.style.textShadow = "0 0 2px orange";
            } 
            else {

                let disRow = Math.abs(i - player_row)
                let disCol = Math.abs(j - player_column)

                if (disRow > 3 || disCol > 3) {
                    span.textContent = "?"
                    span.style.color = "#666"
                }
                else {
                    span.textContent = ",";
                }

                if (disRow > 5 || disCol > 5) {
                    span.textContent = "?"
                    span.style.color = "#444"
                }
                if (disRow > 7 || disCol > 7) {
                    span.textContent = "?"
                    span.style.color = "#222"
                }
                
            }
        map_G.append(span);
        }
        map_G.append("\n")
    }
}
draw()


// movement 

addEventListener("keydown", (event) => {
    if (stamina == 100 && cinnematic == false) {
        if (player_row < wide_map - 1 && event.key === "s") {
        player_row = player_row + 1
        staminaReset()
    }

    if (player_row > 0 && event.key === "w") {
        player_row = player_row - 1
        staminaReset()
    }

    if (player_column > 0 && event.key === "a") {
        player_column = player_column - 1
        staminaReset()
    }
    if (player_column < wide_map - 1 && event.key === "d") {
        player_column = player_column + 1
        staminaReset()
    }
    map_G.textContent = ""
    draw()
    }
})

// stamina 

setInterval(staminaGain , 250)

function staminaGain() {

    if (stamina < 100) {
        stamina = stamina + 20
        if (stamina == 20){
            StaminaBar.textContent = "[ #---- ]"
        }
        if (stamina == 40){
            StaminaBar.textContent = "[ ##--- ]"
        }
        if (stamina == 60){
            StaminaBar.textContent = "[ ###-- ]"
        }
        if (stamina == 80){
            StaminaBar.textContent = "[ ####- ]"
        }        
        if (stamina == 100){
            StaminaBar.textContent = "[ READY ]"
            StaminaBar.style.color = "yellow"
        }  
    }
}

    /// stamina Reset

function staminaReset() {
    stamina = 0
    StaminaBar.textContent = "[ ----- ]"
    StaminaBar.style.color = "white"
}

// Cutscene 1

const Cut1 = ["...", "greetings", "this place is quite", "lonely", "isn't it?"]

const sceneOne = setInterval(cutscene1, 2500)

let part = 0

function cutscene1() {
    if (cinnematic == true) {
        if (Cut1.length <= part) {
            cinnematic = false
            clearInterval(sceneOne)
            cutscene.textContent = ""
        } 
        else {
            cutscene.textContent = Cut1[part++]
        }
    }
}   