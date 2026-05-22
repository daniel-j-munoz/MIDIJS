import Grid from "../GUI/Grid.js";
import Note from "../GUI/Note.js";
import Rectangle from "../GUI/Rectangle.js";
import Vec from "../Math/Vec.js";

document.addEventListener('wheel', function(event) {
    scroll(event)
    scrollBounds()
});

function scroll(event){
    drag([Rectangle.objects, Note.objects], new Vec(-event.deltaX, -event.deltaY))
    let move = new Vec(-event.deltaX, -event.deltaY)
    Grid.shift = Grid.shift.plus(move)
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

function scrollBounds(){
    let push = Grid.shift
    if(push.x > Grid.SHIFT.x){
        drag([Note.objects, Rectangle.objects], new Vec(-push.x + Grid.SHIFT.x, 0))
        Grid.shift.x = Grid.SHIFT.x
    }
    if(push.y > Grid.SHIFT.y){
        drag([Note.objects, Rectangle.objects], new Vec(0, -push.y + Grid.SHIFT.y))
        Grid.shift.y = Grid.SHIFT.y
    } 
}