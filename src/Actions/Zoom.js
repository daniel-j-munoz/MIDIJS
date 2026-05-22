import Grid from "../GUI/Grid.js";
import Note from "../GUI/Note.js";
import Rectangle from "../GUI/Rectangle.js";
import Vec from "../Math/Vec.js";

document.addEventListener('wheel', function(event) {
    if (event.metaKey) {
        zoom(event)
        // pushBack()
    }  
});

/**
//  * Veritcal & Horizontal Zoom
//  */
function zoom(event){
    if(event.shiftKey){ // Vertical Zoom
        stretch(
            [Note.objects, Rectangle.objects],
            1,
            1 + (-event.deltaY / 200),
            new Vec(event.offsetX, event.offsetY)
        )
    } else { // Horizontal Zoom    
        stretch(
            [Note.objects, Rectangle.objects],
            1 + (-event.deltaY / 200), 
            1, 
            new Vec(event.offsetX, event.offsetY)
        )
    }
}

function stretch(array, x, y, pivot){

    // WE also have to stretch the cell information. 

    let cell = Grid.objects[0][0]
    cell.stretch(x, y, pivot)
    Grid.shift = cell.v1
    Grid.size = cell.v2.minus(cell.v1)

    for(let i = 0; i < array.length; i++){
        for(let j = 0; j < array[j].length; j++){
            console.log('s')
            array[i][j].stretch(
                x,
                y,
                pivot
            )
            array[i][j].draw()
        }
    }
}

function pushBack(){
    // Horizontal Zoom Exception 
    let xShift = Grid.objects[0][0].v1.x
    if(xShift > 0){
        console.log("move back horizontally")
        drag([[Note.objects], Grid.objects], new Vec(-xShift, 0))
    }

    // Veritcal Zoom Exception 
    let yShift = Grid.objects[0][0].v1.y
    if(yShift > 0){
        drag([[Note.objects], Grid.objects], new Vec(0, -yShift))
    }
}

/**
 * 
 * @param {*} array 3D Array (Array of matricies) 
 * @param {*} vec 
 */
function drag(array, vec){
    for(let i = 0; i < array.length; i++){
        for(let j = 0; j < array[i].length; j++){
            array[i][j].drag(vec)
            array[i][j].draw()
        }
    }
}