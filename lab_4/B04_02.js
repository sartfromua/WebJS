function Shape() {}

Shape.prototype.area = function() {
    return 0;
};

function Ellipse(a, b) {
    this.a = a;
    this.b = b;
}

Ellipse.prototype = Object.create(Shape.prototype);
Ellipse.prototype.constructor = Ellipse;

Ellipse.prototype.area = function() {
    return Math.PI * this.a * this.b;
};

function Circle(r) {
    this.r = r;
}

Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

Circle.prototype.area = function() {
    return Math.PI * this.r * this.r;
};

const s = new Shape();
const e = new Ellipse(3, 5);
const c = new Circle(4);

console.log("Площа фігури:", s.area());
console.log("Площа еліпса:", e.area());
console.log("Площа круга:", c.area());
