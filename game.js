const map_G = document.getElementById("map")

const StaminaBar = document.getElementById("staminabar")

const textbox = document.getElementById("textbox")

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
        if (player_row < wide_map - 1 && (event.key === "s" || event.key === "ArrowDown")) {
        player_row = player_row + 1
        staminaReset()
    }

    if (player_row > 0 && event.key === "w" || event.key === "ArrowUp") {
        player_row = player_row - 1
        staminaReset()
    }

    if (player_column > 0 && event.key === "a" || event.key === "ArrowLeft") {
        player_column = player_column - 1
        staminaReset()
    }
    if (player_column < wide_map - 1 && event.key === "d" || event.key === "ArrowRight") {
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

    if (cin1 == false) {
        StaminaBar.style.opacity = "0"
    }
    else {
        if (stamina < 100) {
            StaminaBar.style.opacity = "1"

            stamina = stamina + 20

            if (stamina == 20){
                StaminaBar.style.textShadow = "0px 0px 5px #ff7575"
                StaminaBar.style.color = "#ff7575"
                StaminaBar.textContent = "[ Oo--- ]"
            }
            if (stamina == 40){
                StaminaBar.style.textShadow = "0px 0px 5px #ff9393"
                StaminaBar.style.color = "#ff9393"
                StaminaBar.textContent = "[ OOo-- ]"
            }
            if (stamina == 60){
                StaminaBar.style.textShadow = "0px 0px 5px #ffb5b5"
                StaminaBar.style.color = "#ffb5b5"
                StaminaBar.textContent = "[ OOOo- ]"
            }
            if (stamina == 80){
                StaminaBar.style.textShadow = "0px 0px 5px #ffdada"
                StaminaBar.style.color = "#ffdada"
                StaminaBar.textContent = "[ OOOOo ]"
            }        
            if (stamina == 100){
                StaminaBar.style.color = "white"
                StaminaBar.style.textShadow = "0px 0px 5px white"
                StaminaBar.textContent = "[ READY ]"
            }  
        }
    }
}

    /// stamina Reset

function staminaReset() {
    stamina = 0
    StaminaBar.style.textShadow = "0px 0px 5px #ff6c6c"
    StaminaBar.style.color = "#ff6c6c"
    StaminaBar.textContent = "[ o---- ]"
}

// Cutscene 1

const Cut1 = ["...", "greetings", "this world seems quite", "lonely", "isn't it?"]

const sceneOne = setInterval(cutscene1, 200)

let part = 0
let step = 0
let pause = 0
let cin1 = false

function cutscene1() {
    if (cinnematic == true) {
        if (Cut1.length <= part) { // Ending the cutscene
            cin1 = true
            cinnematic = false
            textbox.textContent = ""
            clearInterval(sceneOne)
        }
        else{
            if (step < Cut1[part].length) { // Sentence spelling
                textbox.textContent += Cut1[part][step++]
                textbox.style.color = "#ad0000"
            }
            else {
                if (pause == 5) { // Next sentence updating
                    part++
                    step = 0
                    pause = 0
                    textbox.textContent = ""
                }
                else {
                    pause++
                }
            }
        }
    }
}

// Movement tutorial

const Tut1 = ["Move by using [W] [A] [S] [D] or arrow keys"]

const TutorialScene = setInterval(Tutorial1, 12000)

let partT = 0

function Tutorial1() {
    if (cin1 == true) {
        if (Tut1.length <= partT) {
            clearInterval(TutorialScene)
            textbox.textContent = ""
        } 
        else {
            textbox.textContent = Tut1[partT++]
            textbox.style.color = "#ffffff"
        }
    }
}   