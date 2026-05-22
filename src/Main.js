import Grid from "./GUI/Grid.js"
import Rectangle from "./GUI/Rectangle.js"
import Vec from "./Math/Vec.js"
import { import_midi, get_midi, get_midi_stacks } from "./Midi.js"
import { Matrix, Pair, Vector } from "./Tensor.js"

// Grid
let columns = Grid.BEATS_PER_BAR * Grid.timesteps * Grid.bars 
for(let row = 0; row < Grid.rows; row++){
    for(let column = 0; column < columns; column++){
        let jerry = new Grid(row, column)
    }
}

// Pitch rows
for(let r = 0; r < Grid.rows; r++){
    let v1 = new Vec(0, Grid.size.y * r)
    let v2 = v1.plus(new Vec(Grid.columns * Grid.size.x, Grid.size.y))
    let jerry = new Rectangle(v1, v2)

    if(r % 2 === 0){
        jerry.color = '#262626'
    } else {
        jerry.color = '#1a1a1a'
    }

    jerry.drag(Grid.shift)
    jerry.draw()
}

// Timesteps
for(let c = 0; c < columns; c++){
    let v1 = new Vec(Grid.size.x * c, 0)
    let v2 = v1.plus(new Vec(Grid.size.x, Grid.rows * Grid.size.y))
    let jerry = new Rectangle(v1, v2)
    jerry.color = 'grey'
    let thickness = 0.5
    jerry.size.x = thickness
    jerry.v1.x -= thickness
    jerry.drag(Grid.shift)
    jerry.draw()
}

// Playhead
new Rectangle(new Vec(0, 0), new Vec(1, Grid.rows * Grid.size.y))

let file = '../src/Data/2.mid'
// import_midi(file)

// Parameters
let last_note = 23
let best = 3
let total = 2
let counts_weight = 0 // [0, 1] 