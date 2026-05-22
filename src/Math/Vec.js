
import Matrix from "./Matrix.js"

class Vec {

    constructor(x, y){
        this.matrix = new Matrix(1, 2) // 2 x 1
        this.matrix.column([x, y], 0)
        this.x = this.matrix.data[0][0]
        this.y = this.matrix.data[0][1]    
    }

    dot(v){
        return this.x * v.x + this.y * v.y
    }

    magnitude(){
        return Math.sqrt(
            (this.x * this.x) +
            (this.y * this.y)
        )
    }

    plus(v){
        return new Vec(
            this.x + v.x,
            this.y + v.y
        ) 
    }

    minus(v){
        return new Vec(
            this.x - v.x,
            this.y - v.y
        )
    }

    scale(x){
        return new Vec(
            this.x * x,
            this.y * x
        )
    }

    // Transformation Matrices
    rotate(angle){
        // If vector is 2 x 1 
        let A = new Matrix(2, 2)
        A.column([Math.cos(angle), Math.sin(angle)], 0)
        A.column([-Math.sin(angle), Math.cos(angle)], 1)
        A = A.dot(this.matrix)
        return new Vec(A.data[0][0], A.data[0][1]);
    }   


}

export default Vec 