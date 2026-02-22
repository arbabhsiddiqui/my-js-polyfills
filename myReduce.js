

Array.prototype.myReduce = function (callback, initialState) {

    let result = initialState;
    for (let i = 0; i < this.length; i++) {
        let cal = callback(this[i], result)
        result = cal
    }

    return result
}

const arr = [1, 2, 3];

let result = arr.myReduce((acc, currentVal) => {
    return acc + currentVal
}, 0);


console.log(result)