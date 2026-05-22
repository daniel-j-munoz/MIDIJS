import Shape from "./Shape.js";
import svg from "./svg.js";

class Rectangle extends Shape {

    static objects = []

    static type = 2
    static count = 0

    size

    constructor(v1, v2){
        super()
        this.v1 = v1
        this.v2 = v2
        this.size = this.v2.minus(this.v1)

        let rectangle = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        this.setId(Rectangle.type, Rectangle.count)
        rectangle.setAttribute('id', this.id)
        svg.appendChild(rectangle)       
        Rectangle.objects.push(this)
        Rectangle.count++
    }


    draw(){
        let m = document.getElementById(this.id)
        m.setAttribute("x", this.v1.x)
        m.setAttribute("y", this.v1.y)
        m.setAttribute("width", this.size.x)
        m.setAttribute("height", this.size.y)
        m.setAttribute("fill", this.color)    
    }

    delete(){
        if(document.getElementById(this.id) instanceof Node){
            svg.removeChild(document.getElementById(this.id))
        }
        Rectangle.objects.splice(Rectangle.objects.indexOf(this), 1)
    }
}

export default Rectangle



