

Array.prototype.mapTwo = function (callback) {
    let result = [];

    for (let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this))
    }
    return result
}

const myarry = [3, 4, 6, 7];
const myNewArray = myarry.mapTwo(item => item * 100)

console.log(myNewArray)

