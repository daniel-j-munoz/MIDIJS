import Shape from "./Shape.js"
import Vec from "../Math/Vec.js"

class Grid extends Shape {
    static type = 0
    static count = 0

    /**
     * Timesteps per beat
     */
    static timesteps = 4 
    /**
     * Size of each cell
     */
    static size = new Vec(15, 15).scale(1.2)
    static SHIFT = new Vec(0, 100)  // Remains constant
    static shift = Grid.SHIFT // Constantly changing
    static bars = 64 
    static rows = 12 * 7
    static BEATS_PER_BAR = 4 
    static columns = Grid.timesteps * Grid.BEATS_PER_BAR * Grid.bars
    
    static objects = []

    note = null 

    // Construct a spot 
    constructor(row, column){
        super()
        if (!Grid.objects[row]) {
            Grid.objects[row] = [];
        }

        Grid.objects[row][column] = this
    }

    /**
     * 
     * @param {*} y Y coordinate
     * @returns Row
     */
    static row(y){
        return Math.floor((y - Grid.shift.y)/ Grid.size.y)
    }

    /**
     * 
     * @param {*} x X coordinate
     * @returns Column
     */
    static column(x){
        return Math.floor((x - Grid.shift.x)/ Grid.size.x)  
    }

    static object(row, column){
        let note = Grid.objects[row][column].note
        if(note === undefined){
            return null 
        } else {
            return note
        }
    }

    delete(){

    }
}
export default Grid