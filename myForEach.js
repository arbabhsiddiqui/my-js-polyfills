

Array.prototype.myForEach = function (callback) {
    for (let i = 0; i < this.length; i++) {
        if (i in this) {
            return callback(this[i], i, this)
        }
    }

}

const arr = [1, 2, 3];

arr.myForEach((num, index) => {
    console.log(num, index);
});

