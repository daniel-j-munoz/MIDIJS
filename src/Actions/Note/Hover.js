import { inBounds, inMargin } from "./Add.js"
import Note from "../../GUI/Note.js"
import Grid from "../../GUI/Grid.js"

document.addEventListener('mousemove', hover)

let row, column
export let prevNote

function resetPrevNote() {

    if (prevNote instanceof Note) {
        if(!prevNote.ghost){
            // Check if the prevNote still exists in the grid
        const gridCell = Grid.objects[prevNote.row]?.[prevNote.column]
        
        // If the cell exists and still contains the same note, reset and redraw
        if (gridCell && gridCell.note === prevNote) {
            prevNote.color = Note.colors.default
            prevNote.draw()
        }
        }
    }
}

function setCursor(cursorStyle) {
    document.body.style.cursor = cursorStyle
}

export function hover(event){
   
}

