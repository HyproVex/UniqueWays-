map_G = document.getElementById("map")

const height_map = 17
const wide_map = 17

let player_row = 8
let player_column = 8

// default map generation

function draw() {
    for (let i = 0; i < height_map; i++ ) {
        for (let j = 0; j < wide_map; j++) {
        const span = document.createElement("span");
            if (i == player_row && j == player_column) {
                span.textContent = "@";
                span.style.color = "orange";
                span.style.textShadow = "0 0 2px orange";
            } else
                span.textContent = ",";
        map_G.append(span);
        }
        map_G.append("\n")
    }
}
draw()


// movement 

addEventListener("keydown", (event) => {
    if (player_row < wide_map - 1 && event.key === "s") {
        player_row = player_row + 1
    }

    if (player_row > 0 && event.key === "w") {
        player_row = player_row - 1
    }

    if (player_column > 0 && event.key === "a") {
        player_column = player_column - 1
    }
    if (player_column < wide_map - 1 && event.key === "d") {
        player_column = player_column + 1
    }
    map_G.textContent = ""
    draw()
})
