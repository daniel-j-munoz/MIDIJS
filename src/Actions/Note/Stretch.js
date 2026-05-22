import Grid from "../../GUI/Grid.js"
import Note from "../../GUI/Note.js"
import { inBounds, inMargin } from "./Add.js"
import { hover } from "./Hover.js"

let row, column
// Create Note ==================
document.addEventListener('mousedown', function(event) {
    row = Math.floor((event.offsetY - Grid.shift.y)/ Grid.size.y)
    column = Math.floor((event.offsetX - Grid.shift.x) / Grid.size.x)

    if(inBounds(row, column) && !event.shiftKey){
        let note = Grid.objects[row][column].note
        document.addEventListener('mouseup', mouseup)

        if(event.button === 0 && note instanceof Note && inMargin(event.offsetX, note) && !note.ghost){  
            console.log("Stretch")
            document.addEventListener('mousemove', stretch)
            document.removeEventListener('mousemove', hover)

        }
    }
})

function stretch(event){
    let note = Grid.objects[row][column].note
    let newColumn = Math.floor((event.offsetX - Grid.shift.x)/ Grid.size.x)

    if(note !== null){
        if(column !== newColumn && newColumn < Grid.columns){
            note.color = Note.colors.stretch

            if(newColumn >= note.column){
                let moved = (newColumn - column) * Grid.size.x
                let length = note.columns(0) * Grid.size.x
                let xStretch = 1 + (moved/length)
                note.stretch(xStretch, 1, note.v1)
            }
        
            // Grid Markings
            if(newColumn < column){ // Left
                if(newColumn >= note.column){
                    Grid.objects[row][column].note = null
                    note.columns(-1)
                } 
            } else if(newColumn > column){ // Right
                for(let i = column + 1; i <= newColumn; i++){
                    Grid.objects[row][i].note = note
                    note.columns(+1)
                }
            }
            note.draw()
            column = newColumn
        }
    }
}

function mouseup(){
    let note = Grid.objects[row][column].note
    if(note instanceof Note){
        if(!note.ghost){
            note.color = Note.colors.default
            note.draw()
        }
    }
    
    document.removeEventListener('mousemove', stretch)
    document.addEventListener('mousemove', hover)
    document.removeEventListener('mouseup', mouseup)

}