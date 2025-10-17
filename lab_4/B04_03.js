function Candy(name, weight, sugarPer100g) {
    this.name = name;
    this.weight = weight;
    this.sugarPer100g = sugarPer100g;
}

Candy.prototype.toString = function() {
    return `${this.name} (вага: ${this.weight}г, цукор: ${this.sugarPer100g.toFixed(2)} г/100г, ` +
        `всього: ${this.getTotalSugar().toFixed(1)} г)`;
};

Candy.prototype.getTotalSugar = function() {
    return (this.weight / 100) * this.sugarPer100g;
};

function ChocolateCandy(name, weight) {
    Candy.call(this, name, weight, 55 + Math.random() * 15);
}
ChocolateCandy.prototype = Object.create(Candy.prototype);
ChocolateCandy.prototype.constructor = ChocolateCandy;

function JellyCandy(name, weight) {
    Candy.call(this, name, weight, 35 + Math.random() * 15);
}
JellyCandy.prototype = Object.create(Candy.prototype);
JellyCandy.prototype.constructor = JellyCandy;

function CaramelCandy(name, weight) {
    Candy.call(this, name, weight, 65 + Math.random() * 15);
}
CaramelCandy.prototype = Object.create(Candy.prototype);
CaramelCandy.prototype.constructor = CaramelCandy;

function Present() {
    this.candies = [];
}

Present.prototype.addCandy = function(candy) {
    this.candies.push(candy);
};

Present.prototype.totalWeight = function() {
    return this.candies.reduce((sum, c) => sum + c.weight, 0);
};

Present.prototype.totalSugar = function() {
    return this.candies.reduce((sum, c) => sum + c.getTotalSugar(), 0);
};

Present.prototype.findBySugar = function(min, max) {
    return this.candies.filter(c => c.sugarPer100g >= min && c.sugarPer100g <= max);
};

Present.prototype.toString = function() {
    return this.candies.map(c => c.toString()).join("\n");
};

const p = new Present();

p.addCandy(new ChocolateCandy("Milka", 50));
p.addCandy(new JellyCandy("Haribo", 30));
p.addCandy(new CaramelCandy("Rondo", 25));
p.addCandy(new ChocolateCandy("Snickers", 45));

console.log("Подарунок:\n" + p.toString());
console.log("\nЗагальна вага:", p.totalWeight(), "г");
console.log("Загальна кількість цукру:", p.totalSugar().toFixed(1), "г");

const found = p.findBySugar(40, 60);
console.log("\nЦукерки з вмістом цукру 40–60 г/100г:");
found.forEach(c => console.log(" - " + c.toString()));
