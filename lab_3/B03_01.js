

async function Except_one() {
    if (Math.random() >  0.5) throw new Error("Щось пішло не так1");
    return "Функція 1";
}

async function Except_two() {
    if (Math.random() > 0.5) throw new Error("Щось пішло не так2");
    return "Функція 2";
}

for (let i = 0; i < 10; i++) {
    Promise.any([Except_one(), Except_two()])
        .then(result => console.log("Успішний результат:", result))
        .catch(errors => console.log("Усі проміси відхилені:", errors.message));
}
