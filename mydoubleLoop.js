Array.prototype.myDoubleLoop = function () {
    const result = []

    for (let i = 0; i < this.length; i++) {
        const cal = this[i] * 2;
        result.push(cal)
    }
    return result
}

const myarry = [3, 4, 6, 7];

const myNewArray = myarry.myDoubleLoop()

console.log(myNewArray)