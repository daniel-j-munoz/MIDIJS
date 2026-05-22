class Matrix {
    
    /**
     * 
     * @param {*} n columns
     * @param {*} m rows
     */
    constructor(n, m) {
        this.data = []
        this.n = n
        this.m = m
       
        // Initialize indenity matrix
        for (let i = 0; i < n; i++) {
            this.data.push([]);
            for (let j = 0; j < m; j++) {
                this.data[i].push(0)
            }
        }
    }

    /**
     * Push or set column
     * @param {Array} column Array 
     * @param {number} [i] index
     */
    column(array, i) {
        if (i !== undefined) {
            // Set
            this.data[i] = array
        } else {
            // Push
            this.data.push(array)
        }
    }

    /**
     * Returns a matrix
     * @param {*} matrix 
     * @returns 
     */
    dot(matrix){
        // Columns === Rows
        if(this.n === matrix.m){
            let result = new Matrix(matrix.n, matrix.m);
            // Dot Corresponding Columns & Rows 
            for(let i = 0; i < this.n; i++){
                for(let row = 0; row < this.m; row++){
                    for(let col = 0; col < matrix.n; col++){
                        result.data[col][row] = result.data[col][row] +
                        this.data[i][row] * matrix.data[col][i]
                    }
                }
            }

            return result
        }
    }


}

export default Matrix