// Add a note
import Grid from "../../GUI/Grid.js"
import Note from "../../GUI/Note.js"
import Vec from "../../Math/Vec.js"
import { playNote } from "../../Audio.js"
import { inBounds, inMargin } from "./Add.js"
import { hover } from "./Hover.js"

let row, column

let past_others = []
let past_other_beats = []

// Create Note ==================
document.addEventListener('mousedown', function(event) {
    row = Grid.row(event.offsetY)
    column = Grid.column(event.offsetX)

    if(inBounds(row, column) && !event.shiftKey){
        let note = Grid.object(row, column)
        document.addEventListener('mouseup', mouseup)

        if(event.button === 0 && note instanceof Note && !inMargin(event.offsetX, note) && !note.ghost){
            console.log("Drag")
            note.toggle_select().draw()
            playNote(note.note(), 0.25)
            document.removeEventListener('mousemove', hover)
            document.addEventListener('mousemove', drag)
        }
             
    }
})

let takenBeats = 0

export function drag(event){

    let note = Grid.object(row, column)
    let newRow = Grid.row(event.offsetY)
    let newColumn = Grid.column(event.offsetX)

    /**
     * Create a for loop that only drags selected notes
     */

    if(note instanceof Note){
        if(
            (row !== newRow || column !== newColumn) &&
            (newColumn > -1 && note.column + note.columns(0) - 1 + (newColumn - column) < Grid.columns) &&
            (newRow > - 1 && newRow < Grid.rows)
        ){

            // Drag
            let xShift = (newColumn - column) * Grid.size.x
            let yShift = (newRow - row) * Grid.size.y
            note.drag(new Vec(xShift, yShift))
            note.color = Note.colors.drag
    
            // Update Features (Because Drag) ........................
            // Move
            note.column = (newColumn - column) + note.column
            note.row = newRow

            // Remove Mark
            for(let i = note.column; i < note.column + note.columns(0); i++){
                Grid.objects[row][i].note = null
            }

            // Mark
            for(let i = note.column; i < note.column + note.columns(0); i++){
                if(Grid.objects[newRow][i].note === null){
                    Grid.objects[newRow][i].note = note
                }
            }
    
            playNote(note.note(), 0.25)
            note.draw()
            row = newRow 
            column = newColumn
        }
    }   
       
    
    
}

function mouseup(){
    takenBeats = 0
    document.removeEventListener('mousemove', drag)
    document.addEventListener('mousemove', hover)

    let note = Grid.objects[row][column].note
    if(note instanceof Note){
        note.color = Note.colors.default
        note.draw()
        Note.defaultBeats = note.beats
    }
    document.removeEventListener('mouseup', mouseup)

}