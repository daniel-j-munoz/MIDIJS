// Add a note
import Grid from "../../GUI/Grid.js"
import Note from "../../GUI/Note.js"
import { playNote } from "../../Audio.js"
import { drag } from "./Drag.js"
import { hover } from "./Hover.js"
let note, row, column

document.addEventListener('mousedown', function(event) {
    row = Grid.row(event.offsetY)
    column = Grid.column(event.offsetX)

    if(inBounds(row, column)){
        let spot = Grid.objects[row][column].note

        if(event.button === 0 && !event.shiftKey && spot === null){
            console.log('+')
            document.removeEventListener('mousemove', hover)
            document.addEventListener('mousemove', drag)
            document.addEventListener('mouseup', mouseup)

            note = new Note(row, column, Note.defaultBeats)
            note.color = Note.colors.select
            note.draw()
            playNote(note.note(), 0.25)
        }
    }
})

function mouseup(){
    document.removeEventListener('mousemove', drag)
    document.addEventListener('mousemove', hover)
    document.removeEventListener('mouseup', mouseup)
}


export function inBounds(row, column){
    if(row >= 0 && row < Grid.rows && column >= 0 && column < Grid.columns){
        return true
    } else {
        return false
    }
}

export function inMargin(x, note){
    if(x > note.v2.x - (Note.margin)){
        return true
    } else {
        return false
    }
} 