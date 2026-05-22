import Note from "../../GUI/Note.js"
import Grid from "../../GUI/Grid.js"
import { inBounds } from "./Add.js"
let row, column

document.addEventListener('contextmenu', function(event) {
    event.preventDefault()

    row = Math.floor((event.offsetY - Grid.shift.y)/ Grid.size.y)
    column = Math.floor((event.offsetX - Grid.shift.x) / Grid.size.x)

    if(inBounds(row, column)){
        let note = Grid.objects[row][column].note
        if(note instanceof Note && !note.ghost) {
            note.delete()
        }
        document.addEventListener('mousemove', clear)
        document.addEventListener('mouseup', mouseup)
    }
})


function mouseup(){
    document.removeEventListener('mouseup', mouseup)
    document.removeEventListener('mousemove', clear)
}


function clear(event){
    row = Math.floor((event.offsetY - Grid.shift.y) / Grid.size.y)
    column = Math.floor((event.offsetX - Grid.shift.x) / Grid.size.x)

    if(inBounds(row, column)){
        let note = Grid.objects[row][column].note
        if(note instanceof Note){
            if(!note.ghost){
                console.log('-')
                note.delete()
            }  
        } 
    }
}


