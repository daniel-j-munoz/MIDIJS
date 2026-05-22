import Grid from "./Grid.js";
import svg from "./svg.js";
import Vec from "../Math/Vec.js";
import Shape from "./Shape.js";

import { notes } from "../Data/notes.js";

class Note extends Shape {

    static type = 1
    static count = 0

    static objects = [] 
    static selected = []

    // Margin for stretch
    static margin = Grid.size.x / 2

    static defaultBeats = 1

    // Note Data ---------
    row // Vertical Index
    column // Time Step 
    beats

    ghost = false

    // Theme ==============================
    color = Note.colors.default
    static colors = {
        default: '#449c52',
        hover: '#215929', // Darkened
        stretch: '#ff0000', 
        drag: 'red',    
        ghost: '#449c52', // Ghost has lessened opacity
        select: '#6ca0ba'
    }

    // Visual Letter for note
    constructor(row, column, beats){
        super()
        let cell = document.createElementNS("http://www.w3.org/2000/svg", "rect")
        this.setId(Note.type, Note.count)
        cell.setAttribute('id', this.id)
        svg.appendChild(cell)   

        this.row = row 
        this.column = column  
        this.beats = beats 

        this.v1 = new Vec(column * Grid.size.x + Grid.shift.x, row * Grid.size.y + Grid.shift.y)
        this.v2 = this.v1.plus(Grid.size)
        this.v2 = new Vec(this.v1.x + (this.columns(0) * Grid.size.x), this.v2.y)

        // Grid Markings 
        for(let i = column; i < (column + this.columns(0)); i++){
            Grid.objects[row][i].note = this
        }

        Note.objects.push(this)
        Note.count++
    }

    draw(){
        this.v2 = new Vec(this.v1.x + (this.columns(0) * Grid.size.x), this.v2.y)

        let cell = document.getElementById(this.id)
        let diagonal = this.v2.minus(this.v1)
        cell.setAttribute("x", this.v1.x)
        cell.setAttribute("y", this.v1.y)
        cell.setAttribute("width", diagonal.x)
        cell.setAttribute("height", diagonal.y)
        cell.setAttribute("fill", this.color)  

        let roundingRadius = 8; // You can change this value
        cell.setAttribute("rx", roundingRadius);
        cell.setAttribute("ry", roundingRadius); 

        if(this.ghost){
            cell.setAttribute('style', 'opacity: 0.25;')
        }
    }

    delete(){
        // Remove Marks
        for(let i = this.column; i < this.column + this.columns(0); i++){
            Grid.objects[this.row][i].note = null
        }
        svg.removeChild(document.getElementById(this.id))
        Note.objects.splice(Note.objects.indexOf(this), 1)
    }

    /**
     * 
     * @returns String C4, C#4, etc...
     */
    note(){
        return notes[Grid.rows - this.row]
    }

    /**
     * Length in columns Or maybe change name to column 
     */
    columns(i){
        let timeSteps = (this.beats * Grid.timesteps) + i
        this.beats = timeSteps / Grid.timesteps
        return timeSteps
    }

    toggle_ghost(){
        if(this.ghost){
            this.ghost = false
            this.color = Note.colors.default
            // Grid Markings 
            for(let i = this.column; i < (this.column + this.columns(0)); i++){
                Grid.objects[this.row][i].note = this
            }
        } else {
            this.ghost = true
            this.color = Note.colors.ghost
            // Grid Markings 
            for(let i = this.column; i < (this.column + this.columns(0)); i++){
                Grid.objects[this.row][i].note = null
            }
        }
        return this
    }

    toggle_select(){
        if(Note.selected.includes(this)){
            this.color = Note.colors.default
            Note.selected.splice(Note.selected.indexOf(this), 1)
        } else {
            this.color = Note.colors.select 
            Note.selected.push(this)
        }
        return this
    }
}

export default Note; 

