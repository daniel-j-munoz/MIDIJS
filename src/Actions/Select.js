import Grid from "../GUI/Grid.js"
import Vec from "../Math/Vec.js"
import Rectangle from "../GUI/Rectangle.js"
import Note from "../GUI/Note.js"

let row, column

let topLeft = new Vec(0, 0)
let bottomRight = new Vec(0, 0)
let box

// Create Note ==================
document.addEventListener('mousedown', function(event) {
    row = Math.floor((event.offsetY - Grid.shift.y)/ Grid.size.y)
    column = Math.floor((event.offsetX - Grid.shift.x) / Grid.size.x)

    document.addEventListener('mouseup', mouseup)

    if(event.button === 0 && event.shiftKey){
        topLeft.x = event.offsetX
        topLeft.y = event.offsetY

        box = new Rectangle(topLeft, bottomRight)
        box.color = 'red'

        document.addEventListener('mousemove', selection)
    }
    
})

function selection(event){
    bottomRight.x = event.offsetX
    bottomRight.y = event.offsetY

    box.v2 = bottomRight
    box.size = box.v2.minus(box.v1)
    box.draw()
}

function mouseup(event){

    document.removeEventListener('mouseup', mouseup)
    document.removeEventListener('mousemove', selection)


    if(box instanceof Rectangle){
        box.delete()

    }

    if(topLeft.minus(bottomRight).magnitude() > 50){

        Note.selected = []
            
        // Gain bounds
        let start_row = row 
        let end_row = Math.ceil((event.offsetY - Grid.shift.y)/ Grid.size.y)
        let start_column = column 
        let end_column = Math.ceil((event.offsetX - Grid.shift.x) / Grid.size.x)

        // Find notes 
        for(let x = start_column; x <= end_column; x++){
            for(let y = start_row; y <= end_row; y++){
                let note = Grid.objects[y][x].note 
                if(note instanceof Note){
                    if(!Note.selected.includes(note)){
                        note.color = Note.colors.select
                        note.draw()
                        Note.selected.push(note)
                        console.log(Note.selected.length)
                    }
                }
            }
        } 
    }
}