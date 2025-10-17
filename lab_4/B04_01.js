Object.prototype.size = function () {
    return Object.keys(this).filter(key => typeof this[key] !== 'function').length;
};

const user = {
    name: 'Bogdan',
    birthday: '21.05.2003',
};

const car = {
    brand: 'Toyota',
    model: 'Camry',
    year: 2021
};

const mixed = {
    a: 1,
    b: 'test',
    c: true,
    d: false,
};

console.log(user.size());
console.log(car.size());
console.log(mixed.size());
