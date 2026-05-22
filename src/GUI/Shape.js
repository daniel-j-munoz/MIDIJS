import Matrix from "../Math/Matrix.js"
import Vec from "../Math/Vec.js"

class Shape {

    id
    v1
    v2
    color

        /**
     * 
     * @param {*} type class type 
     * @param {*} i i'th instance
     */
        setId(type, i){
        this.id = `${type}${i}`
    }    

    drag(v){
        this.v1 = this.v1.plus(v)
        this.v2 = this.v2.plus(v)
    }

    /**
     * 
     * @param {*} x Horizontal Scaling Factor
     * @param {*} y Vertical Scaling Factor
     * @param {*} pivot 
     */
    stretch(x, y, pivot){

        // Scale S(x)
        /**
         * x 0
         * 0 y
         */
        let A = new Matrix(2, 2)
        A.column([x, 0], 0)
        A.column([0, y], 1)
            
        let point = this.v1.minus(pivot)
        point = A.dot(point.matrix)
        point = new Vec(point.data[0][0], point.data[0][1])
        this.v1 = pivot.plus(point)

        let point2 = this.v2.minus(pivot)
        point2 = A.dot(point2.matrix)
        point2 = new Vec(point2.data[0][0], point2.data[0][1])
        this.v2 = pivot.plus(point2)
    
    }

   
}

export default Shape