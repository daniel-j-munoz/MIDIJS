class Tensor {
    constructor() {
        this.pairs = []
        this.random = Math
    }

    // ............................................................ Tensor Operations .....................................................................
    element_wise(vector, operator) {
        const output = this.copy()

        if(this.pairs.length !== vector.pairs.length){
            throw new Error("Vectors must be of the same length for element-wise operations.")
        }

        for (let i = 0; i < output.pairs.length; i++) {
            switch(operator) {
                case '+':
                    output.pairs[i].value = output.value(i) + vector.value(i)
                    break
                case '-':
                    output.pairs[i].value = output.value(i) - vector.value(i)
                    break
                case '*':
                    output.pairs[i].value = output.value(i) * vector.value(i)
                    break
                case '/':
                    output.pairs[i].value = output.value(i) / vector.value(i)
                    break
            }
        }
        return output
    }

    plus(matrix) {
        return this.element_wise(matrix, '+')
    }

    minus(matrix) {
        return this.element_wise(matrix, '-')
    }

    scale(x) {
        const value = Number(x)
        const output = this.copy()
        for (let i = 0; i < this.pairs.length; i++) {
            output.pairs[i].value = this.pairs[i].value * value
        }
        return output
    }

    // ............................................................ Data Manipulation .....................................................................
    randomize(a, b) {
        const output = this.copy()
        for (let i = 0; i < this.pairs.length; i++) {
            output.pairs[i] = new Pair("-", Math.random() * (b - a) + a)
        }
        return output
    }

    shuffle() {
        const map = new Map()
        for (let i = 0; i < this.pairs.length; i++) {
            let randomIndex
            do {
                randomIndex = Math.floor(Math.random() * this.pairs.length)
            } while (Array.from(map.values()).includes(randomIndex))
            map.set(this.pairs[i], randomIndex)
        }

        const output = this.copy()
        map.forEach((index, pair) => {
            output.pairs[index] = pair
        })
        return output
    }

    sort() {
        const output = this.copy()
        const n = output.pairs.length
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (output.pairs[j].value > output.pairs[j + 1].value) {
                    // Swap elements
                    [output.pairs[j], output.pairs[j + 1]] = [output.pairs[j + 1], output.pairs[j]]
                }
            }
        }
        return output
    }

    range(a, b) {
        const values = this.values()
        const min = Math.min(...values)
        const max = Math.max(...values)

        const output = this.copy()
        for (let i = 0; i < this.size(); i++) {
            const factor = (b - a) / (max - min)
            const value = factor * (this.value(i) - min) + a
            output.set(i, new Pair(this.key(i), value))
        }
        return output
    }

    // ............................................................ Statistical Methods .....................................................................
    frequencies() {
        const output = new Vector(0)
        for (let i = 0; i < this.pairs.length; i++) {
            if (output.value(this.get(i)) === null) {
                output.add(new Pair(this.get(i), 1))
            } else {
                output.set(i, this.get(i), output.get(this.get(i)) + 1)
            }
        }
        return output.sort()
    }

    mean() {
        return this.pairs.reduce((acc, pair) => acc + pair.value, 0) / this.pairs.length
    }

    variance() {
        const mean = this.mean()
        return this.pairs.reduce((acc, pair) => acc + Math.pow(pair.value - mean, 2), 0) / this.pairs.length
    }

    std() {
        return Math.pow(this.variance(), 1/2)
    }

    standardize() {
        const output = this.copy()
        const mean = this.mean()
        const sigma = this.std()
        for (let i = 0; i < this.size(); i++) {
            output.set(i, (this.value(i) - mean) / sigma)
        }
        return output
    }

    max(){
        let max = -Infinity
        for(let pair of this.pairs){
            if(pair !== undefined){
                let value = pair.value
                if(value > max){
                    max = value 
                }
            }
        }
        return max 
    }

    // ............................................................ Get & Set Methods .....................................................................


    // .................................................................. Get Methods
    /**
     * Key by index
     * @param {*} i 
     * @returns 
     */
    key(i) {
        return this.pairs[i].key
    }

    /**
     * Value by index
     * @param {*} i 
     * @returns 
     */
    value(i) {
        return this.pairs[i].value
    }

    get(i) {
        return this.pairs[i]
    }

    size() {
        return this.pairs.length
    }

    values() {
        let output = [] 
        for(let pair of this.pairs){
            output.push(pair.value)
        }
        return output 
    }

    // .................................................................. Set Methods
    /**
     * Set by index
     * @param {*} i 
     * @param {*} pair As Pair or Key, Value
     */
    set(i, pair) {
        if (pair instanceof Pair) {
            this.pairs[i] = pair
        } else {
            this.pairs[i] = new Pair(arguments[1], arguments[2])
        }
    }

    /**
     * Set by index
     * @param {*} i 
     * @param {*} pair As Pair or Key, Value
     */
    set_value(i, value) {
        this.pairs[i].value = value
    }


    set_key(i, key) {
        this.pairs[i].key = key
    }

    add(pair) {
        if (pair instanceof Pair) {
            this.pairs.push(pair)
        } else {
            this.pairs.push(new Pair(arguments[0], arguments[1]))
        }
        return this
    }

    add_value(value){
        this.pairs.push(new Pair(null, value))
        
        return this
        
    }

    // .................................................................. Key Methods 
    set_by_key(key, pair) {
        const index = this.pairs.findIndex(p => p.key === key)
        if (index !== -1) {
            this.pairs[index] = pair
        } else {
            this.pairs.push(pair)
        }
    }

    /**
     * 
     * @param {} key 
     * @returns Returns null if not found
     */
    value_by_key(key) {
        let index = this.pairs.findIndex(pair => pair.key === key)
        return index === -1 ? null : this.value(index)
    }

    /**
     * 
     * @param {} key 
     * @returns Returns null if non-existent
     */
    get_by_key(key) {
        const index = this.pairs.findIndex(pair => pair.key === key)
        return index === -1 ? null : this.get(index)
    }

    // .................................................................... Other ...............................................................................
    output_size() {
        if (this instanceof Vector) {
            console.log("Size " + this.pairs.length)
        } else if (this instanceof Matrix) {
            console.log("Size " + this.rows + ", " + this.columns)
        }
    }

    sum() {
        let total = 0
        for (let i = 0; i < this.pairs.length; i++) {
            total += this.value(i)
        }
        return total
    }

    normalize() {
        const output = this.copy()
        return output.scale(output.magnitude())
    }

    magnitude() {
        return Math.sqrt(this.pairs.reduce((acc, pair) => acc + Math.pow(pair.value, 2), 0))
    }
}

// ===================================================================== Matrix Class ===================================================================================================
// =====================================================================================================================================================================================

class Matrix extends Tensor {
    constructor(rows = 0, columns = 0) {
        super()
        this.rows = rows
        this.columns = columns 

        // Initalize Column & Row Keys
        let column_keys = []
        for(let i = 0; i < this.columns; i++){
            column_keys.push(i)
        }
        this.column_keys = new Vector(...column_keys)

        let row_keys = []
        for(let i = 0; i < this.rows; i++){
            row_keys.push(i)
        }
        this.row_keys = new Vector(...row_keys)

        
        // Initalize Data
        for (let i = 0; i < rows * columns; i++) {
            this.pairs.push(new Pair(null, 1.0))
        }
    }

    // .................................................................... Matrix Operations ...............................................................................
    weave(other) {
        if (this.columns !== other.rows) {
            throw new Error(`Incompatible dimensions: (${this.rows}, ${this.columns}) (${other.rows}, ${other.columns}) => ${this.columns} != ${other.rows}`)
        }

        let result = new Matrix(this.rows, other.columns)
        
        for (let i = 0; i < this.rows; i++) {
            let row = this.get_row(i)
            for (let j = 0; j < other.columns; j++) {
                result.set(i, j, new Pair(other.get_column(j).key(i), row.dot(other.get_column(j))))
            }
        }
        return result
    }

    convolve(filter) {
        const width = Math.floor(filter.columns / 2)
        const height = Math.floor(filter.rows / 2)
        const output = this.copy()

        for (let x = 0; x < this.columns; x++) {
            for (let y = 0; y < this.rows; y++) {
                let sum = 0.0
                for (let h = -width; h <= width; h++) {
                    for (let k = -height; k <= height; k++) {
                        if ((x + h) >= 0 && (x + h) < this.columns && (y + k) >= 0 && (y + k) < this.rows) {
                            sum += this.value(x + h, y + k) * filter.value(h + width, k + height)
                        }
                    }
                }
                output.set(x, y, new Pair(output.get(x, y), sum))
            }
        }
        return output
    }

    transpose() {
        const result = new Matrix(this.columns, this.rows)
        for (let i = 0; i < this.rows; i++) {
            result.set_column(i, this.get_row(i))
        }
        return result
    }

    identity() {
        if (this.rows !== this.columns) {
            throw new Error("Matrix must be square: " + this.rows + " != " + this.columns)
        }
        const result = new Matrix(this.rows, this.columns).scale(0)
        for (let i = 0; i < this.rows; i++) {
            result.pairs[this.columns * i + i] = new Pair(null, 1.0)
        }
        return result
    }

    // .................................................................... Row & Column Operations ...............................................................................

    // ........................................................................ Row Methods

    /**
     * @param {*} row 
     * @returns 
     */
    get_row(row) {
        let array = new Array(this.columns).fill(0)
 
        // Set 
        let output = new Vector(...array)
        let j = 0 
        for(let i = 0; i < this.columns; i++){
            output.set(j, this.get(row, i))
            j++
        }

        return output 
    }

    set_row(row, vector) {
        this.resize(row + 1, vector.pairs.length)
        const start = row * this.columns
        for (let i = 0; i < vector.pairs.length; i++) {
            this.pairs[start + i] = vector.get(i)
        }
        return this
    }

    add_row(vector) {
        if (Array.isArray(arguments[0])) {
            return this.set_row(this.rows, new Vector(...arguments))
        }
        return this.set_row(this.rows, vector)
    }

    delete_row(i) {
        const output = new Matrix(0, 0)
        for (let row = 0; row < this.rows; row++) {
            if (row !== i) {
                output.add_row(this.get_row(row))
            }
        }
        return output
    }

    // ........................................................................ Column Methods
    /**
     * @param {*} column 
     * @returns 
     */
    get_column(column) {
        let array = new Array(this.rows).fill(0)
 
        // Set 
        let output = new Vector(...array)
        let j = 0 
        for(let i = 0; i < this.rows; i++){
            output.set(j, this.get(i, column))
            j++
        }

        return output 
    }

    set_column(column, vector) {
        this.resize(vector.pairs.length, column + 1)
        for (let i = 0; i < vector.pairs.length; i++) {
            this.pairs[i * this.columns + column] = vector.get(i)
        }
        return this
    }

    add_column(vector) {
        if (Array.isArray(arguments[0])) {
            return this.set_column(this.columns, new Vector(...arguments))
        }
        return this.set_column(this.columns, vector)
    }

    delete_column(i) {
        const output = new Matrix(0, 0)
        for (let column = 0; column < this.columns; column++) {
            if (column !== i) {
                output.add_column(this.get_column(column))
            }
        }
        return output
    }

    // .................................................................... Get & Set Methods (Matrix Implementation) ...............................................................................
    /**
     * Matrix always infers row, column arguments
     * @param {*} row 
     * @param {*} column 
     * @returns 
     */
    key(row, column) {
        let pair = this.get(row, column)
        return pair ? pair.key : null
    }

    value(row, column) {
        let pair = this.get(row, column)
        return pair ? pair.value : null
    }

    get(row, column) {
        let pair = this.pairs[this.columns * row + column]
        return pair ? pair : null
    }

    set(row, column, pair) {
        if(pair instanceof Pair){
            this.pairs[this.columns * row + column] = pair
        } else {
            this.pairs[this.columns * row + column] = new Pair(arguments[2], arguments[3])
        }
        return this
    }

    set_value(row, column, value) {

        // Resize
        let new_row = row >= this.rows ? row : this.rows
        let new_column = column >= this.columns ? column : this.columns
        this.resize(new_row, new_column)

        let index = this.columns * row + column
        let pair = this.pairs[index]
        if(pair === undefined){
            this.pairs[index] = new Pair(null, value)
        } else {
            this.pairs[index].value = value
        }
        return this
    }

    // ........................................................................ Key Methods
    /**
     * Returns null if not found 
     * @param {*} key 
     * @returns 
     */
    get_column_by_key(key){
        let found = false 
        for(let i = 0; i < this.column_keys.pairs.length; i++){
            if(this.column_keys.key(i) === key){
                found = true
            }
        }
   
        if(found){
            return this.get_column(this.column_keys.value_by_key(key))
        } else {
            return null
        }
    }

    set_column_by_key(key, column){
        this.set_column(this.column_keys.value_by_key(key), column)
        return this 
    }

    add_column_by_key(key, column){
        this.add_column(column)
        this.column_keys.add(key, this.columns - 1)
        return this 
    }

    get_row_by_key(key){
        return this.get_row(this.row_keys.value(key))
    }

    set_row_by_key(key, row){
        this.set_row(this.row_keys.value(key), row)
        return this 
    }

    add_row_by_key(key, row){
        this.add_row(row)
        this.row_keys.add(new Pair(key, this.rows - 1))
        return this 
    }

    // .................................................................... Resize Methods .....................................................................................
    /**
     * Only expands does not shrink as of now
     * @param {*} targetRows 
     * @param {*} targetColumns 
     */
    resize(targetRows, targetColumns) {
        if (targetRows > this.rows) this.resize_rows(targetRows)
        if (targetColumns > this.columns) this.resize_columns(targetColumns)
    }

    resize_rows(targetRows) {
        const newSize = targetRows * this.columns
        while (this.pairs.length < newSize) {
            this.pairs.push(new Pair(null, 0.0))
        }
        this.rows = targetRows
    }

    resize_columns(targetColumns) {
        const newPairs = []
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < targetColumns; j++) {
                newPairs.push(j < this.columns ? this.pairs[i * this.columns + j] : new Pair(null, 0.0))
            }
        }
        this.pairs = newPairs
        this.columns = targetColumns
    }

    // ..................................................................... Other .....................................................................................
    copy() {
        const copy = new Matrix(this.rows, this.columns)
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.columns; col++) {
                copy.set(row, col, new Pair(this.key(row, col), this.value(row, col)))
            }
        }
        return copy
        
    }

    print(type) {
        for (let i = 0; i < this.rows; i++) {
            console.log()
            for (let j = 0; j < this.columns; j++) {
                process.stdout.write((type.toLowerCase() === "keys" ? this.key(this.columns * i + j) : this.value(this.columns * i + j)) + " ")
            }
        }
        console.log("\n")
    }

    
}


// ===================================================================== Vector Class ==============================================================================================
// =====================================================================================================================================================================================

class Vector extends Tensor {
    constructor(...values) {
        super()
        this.x = 0
        this.y = 0
        this.z = 0

        if (values.length > 1) {
            values.forEach(value => {
                this.pairs.push(new Pair(null, value))
            })
        }
        this.xyz()
    }

    dot(vector) {
        return this.pairs.reduce((acc, pair, i) => acc + this.value(i) * vector.value(i), 0)
    }

    rotate(radians) {
        const matrix = new Matrix()
            .add_column(Math.cos(radians), Math.sin(radians))
            .add_column(-Math.sin(radians), Math.cos(radians))

        const vector = new Matrix().add_column(this)
        return new Vector(...matrix.weave(vector).values())
    }

    xyz() {
        for (let i = 0; i < Math.min(3, this.pairs.length); i++) {
            switch(i) {
                case 0:
                    this.x = typeof this.value(0) === 'number' ? this.value(0) : 0.0
                    break
                case 1:
                    this.y = typeof this.value(1) === 'number' ? this.value(1) : 0.0
                    break
                case 2:
                    this.z = typeof this.value(2) === 'number' ? this.value(2) : 0.0
                    break
            }
        }
    }

    print(type) {
        console.log(this.values())
        this.pairs.forEach(pair => {
            switch(type.toLowerCase()) {
                case "keys":
                    console.log(pair.key)
                    break
                case "values":
                    console.log(pair.value)
                    break
            }
        })
    }

    copy() {
        const vec = new Vector(0)
        this.pairs.forEach(pair => {
            vec.pairs.push(new Pair(pair.key, pair.value))
        })
        return vec
    }
}

class Pair {
    constructor(key, value) {
        this.key = key
        this.value = Number(value)
    }
}

export { Pair, Tensor, Vector, Matrix }