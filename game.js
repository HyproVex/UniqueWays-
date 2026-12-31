
let BackGround_Music = document.getElementById("BackGroundMusic")

////////////////////////////////////////////////////////////////////////////////////////////

// Map 


const map_G = document.getElementById("map")

const height_map = 17
const wide_map = 17

////////////////////////////////////////////////////////////////////////////////////////////

// Stamina Bar
const StaminaBar = document.getElementById("staminabar")

// Main Text box
const textbox = document.getElementById("textbox")

////////////////////////////////////////////////////////////////////////////////////////////

let Player = [
    {
        row : 10,
        column : 8,
        symbol : "&",
        color : "orange",
        glow : "0 0 2px orange",
        cinnematic : true,
        visible: true,
        stamina: 0
    },
] 

const Obstacles = [
    {
        row: 3,
        column: 8,
        symbol: "†",
        color: "white",
        glow: "0 0 2px white",
        interactable: true
    },
]

////////////////////////////////////////////////////////////////////////////////////////////

// Collision detection



function Collision(row, column) {
    /// if theres something from obstacles return True or False
    return Obstacles.some( obstacle => obstacle.row == row && obstacle.column == column) /// if the row of the obstacle matches with players row == true => can't move
}

////////////////////////////////////////////////////////////////////////////////////////////

function Is_Interactable(object) {
    return object.interactable == true
}

////////////////////////////////////////////////////////////////////////////////////////////

// default map generation

function draw() {
    for (let i = 0; i < height_map; i++ ) {
        for (let j = 0; j < wide_map; j++) {
        const span = document.createElement("span");
        
        const OB = Obstacles.find(obstacle => obstacle.row == i && obstacle.column == j)
            
            if ( OB != undefined) {
                span.textContent = OB.symbol;
                span.style.color = OB.color;
                span.style.textShadow = OB.glow;
            }
            else {
                if (i == Player[0].row && j == Player[0].column && Player[0].visible == true) {
                    span.textContent = Player[0].symbol;
                    span.style.color = Player[0].color;
                    span.style.textShadow = Player[0].glow;
                }
                else{
                    // vignette effect

                    let disRow = Math.abs(i - Player[0].row)
                    let disCol = Math.abs(j - Player[0].column)

                    if (disRow > 2 || disCol > 2) {
                        span.textContent = ","
                        span.style.color = "#333"
                    }
                    else {
                        span.textContent = ",";
                        span.style.color = "#666"
                    }

                    if (disRow > 3 || disCol > 3) {
                        span.textContent = ","
                        span.style.color = "#222"
                    }
                    if (disRow > 4 || disCol > 4) {
                        span.textContent = ","
                        span.style.color = "#111"
                    }
                    if (disRow > 5 || disCol > 5) {
                        span.textContent = ""
                    }
                }
            }
        map_G.append(span);
        }
        map_G.append("\n")
    }
}
draw()
map_G.style.animation = "Entry 1s linear"

////////////////////////////////////////////////////////////////////////////////////////////

// movement 

addEventListener("keydown", (event) => {
    if (Player[0].stamina == 100 && Player[0].cinnematic == false ) {
        if (Player[0].row < height_map - 1 && !Collision(Player[0].row + 1, Player[0].column) && (event.key === "s" || event.key === "ArrowDown")) {
        Player[0].row++
        staminaReset()
        }

        if (Player[0].row > 0 && !Collision(Player[0].row - 1, Player[0].column) && (event.key === "w" || event.key === "ArrowUp")) {
        Player[0].row--
        staminaReset()
        }

        if (Player[0].column > 0 && !Collision(Player[0].row, Player[0].column - 1) && (event.key === "a" || event.key === "ArrowLeft")) {
        Player[0].column--
        staminaReset()
        }
        if (Player[0].column < wide_map - 1 && !Collision(Player[0].row, Player[0].column + 1) && (event.key === "d" || event.key === "ArrowRight")) {
        Player[0].column++
        staminaReset()
        }   
    map_G.textContent = ""
    draw()
    }
    
    // finds the closest interactable object and checks if it's interactable
    const IP /* Interactable Prop */ = Obstacles.find(prop => Is_Interactable(prop) == true && (Math.abs(Player[0].row - prop.row) + Math.abs(Player[0].column - prop.column) == 1))

    if ( IP != undefined && Player[0].cinnematic == false ) {

        textbox.textContent = "[E]"
        textbox.style.color = "yellow"

        textbox.style.animation = "none"
        clearInterval(TutorialScene)

        if (event.key === "e") {

            PrologueCutscene(IP)

            textbox.textContent = ""
        }
    }
    else{
        
        // if player leaves the interactable zone, erase the [E]
        if (textbox.textContent == "[E]"){
            textbox.textContent = ""
        }
    } 
})

////////////////////////////////////////////////////////////////////////////////////////////

// STAMINA

setInterval(staminaGain , 100)

function staminaGain() {

    if (cin1 == false) {
        StaminaBar.style.opacity = "0"
    }
    else {
        if (Player[0].stamina < 100) {

            Player[0].stamina = Player[0].stamina + 10

            if (Player[0].stamina == 10){
                StaminaBar.style.textShadow = "0px 0px 5px #ff7575"
                StaminaBar.style.color = "#ff6868"
                StaminaBar.textContent = "[ O____ ]"
            }
            if (Player[0].stamina == 20){
                StaminaBar.style.textShadow = "0px 0px 5px #ff7575"
                StaminaBar.style.color = "#ff7b7b"
                StaminaBar.textContent = "[ Oo___ ]"
            }
            if (Player[0].stamina == 30){
                StaminaBar.style.textShadow = "0px 0px 5px #ff9393"
                StaminaBar.style.color = "#ff8f8f"
                StaminaBar.textContent = "[ OO___ ]"
            }
            if (Player[0].stamina == 40){
                StaminaBar.style.textShadow = "0px 0px 5px #ff9393"
                StaminaBar.style.color = "#ffa3a3"
                StaminaBar.textContent = "[ OOo__ ]"
            }
            if (Player[0].stamina == 50){
                StaminaBar.style.textShadow = "0px 0px 5px #ffb5b5"
                StaminaBar.style.color = "#ffaaaa"
                StaminaBar.textContent = "[ OOO__ ]"
            }
            if (Player[0].stamina == 60){
                StaminaBar.style.textShadow = "0px 0px 5px #ffb5b5"
                StaminaBar.style.color = "#ffb5b5"
                StaminaBar.textContent = "[ OOOo_ ]"
            }
            if (Player[0].stamina == 70){
                StaminaBar.style.textShadow = "0px 0px 5px #ffdada"
                StaminaBar.style.color = "#ffc4c4"
                StaminaBar.textContent = "[ OOOO_ ]"
            }
            if (Player[0].stamina == 80){
                StaminaBar.style.textShadow = "0px 0px 5px #ffdada"
                StaminaBar.style.color = "#ffdada"
                StaminaBar.textContent = "[ OOOOo ]"
            }
            if (Player[0].stamina == 90){
                StaminaBar.style.textShadow = "0px 0px 5px #ffdada"
                StaminaBar.style.color = "#ffe7e7"
                StaminaBar.textContent = "[ OOOOO ]"
            }        
            if (Player[0].stamina == 100){
                StaminaBar.style.color = "white"
                StaminaBar.style.textShadow = "0px 0px 5px white"
                StaminaBar.textContent = "[ READY ]"
            }  
        }
    }
}

    /// stamina Reset

function staminaReset() {
    Player[0].stamina = 0
    StaminaBar.style.textShadow = "0px 0px 5px #ff5454"
    StaminaBar.style.color = "#ff5454"
    StaminaBar.textContent = "[ o____ ]"
}

////////////////////////////////////////////////////////////////////////////////////////////
    
// Cutscene 1



/// Cutscene 1 text
const Cut1 = [
            "...",
            "child",
            "Oh my poor child",
            "It must be so difficult...",
            "To be all alone...",
            "In the middle of everything that's happening...",
            "Let me at least help you this way..."
            ]
            
            

const sceneOne = setInterval(cutscene1, 80)

let part = 0
let step = 0
let pause = 0
let cin1 = false
let LastPart = Cut1[Cut1.length - 1]



/// Main cutscene1 Function
function cutscene1() {
    if (Player[0].cinnematic == true) {
        if (Cut1.length <= part) { // Ending the cutscene

            /// stamina bar reveal
            Player[0].stamina = 80
            StaminaBar.style.opacity = "1"
            StaminaBar.style.animation = "Entry 3s linear"

            /// logged first cutscene and enable player to play
            cin1 = true
            Player[0].cinnematic = false

            clearInterval(sceneOne)
        }
        else{
            if (step < Cut1[part].length) { // Sentence spelling
                textbox.textContent += Cut1[part][step++]
                textbox.style.color = "#ffffff"
            }
            else {
                if (pause == 20) { // Next sentence updating
                    if (LastPart == Cut1[part]){
                        textbox.style.animation = "Vanish 3s linear forwards"
                        part++
                    }
                    else{
                        part++
                        step = 0
                        pause = 0
                        textbox.textContent = ""
                    }
                }
                else {
                    pause++
                }
            }
        }
    }
}

// Movement tutorial

/// Tutorial1 text
const Tut1 = [
            "Move by using [W] [A] [S] [D] or arrow keys"
            ]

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
            textbox.style.color = "yellow"

            textbox.style.animation = "none"
            textbox.offsetWidth // browser correction about animation change
            textbox.style.animation = "Vanish 3s linear forwards 7s"
        }
    }
}   


function PrologueCutscene(interactable) {

    Player[0].cinnematic = true

    BackGround_Music.pause()

    const interactable_index = Obstacles.indexOf(interactable)
    Obstacles.splice(interactable_index, 1)

    map_G.textContent = ""
    draw()

    setTimeout(() => {
        Player[0].visible = false,
        map_G.textContent = "",
        draw()
    }, 2000)

    setTimeout(() => {
        map_G.textContent = "",
        StaminaBar.style.display = "none"
    }, 5000)
}