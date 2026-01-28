export default function ClassesTS() {
    return (
        <>
            <h3 className="lang__subheader" id="classes">
                Классы (Classes)
            </h3>

            <div className="lang__body">
                <p>
                    В TypeScript классы работают так же, как в JavaScript, но
                    добавляются
                    <strong>
                        {' '}
                        типизация, модификаторы доступа и readonly свойства
                    </strong>
                    . Это делает объектно-ориентированное программирование
                    безопаснее.
                </p>
            </div>

            <h4 className="lang__h4">Простой класс</h4>

            <pre className="lang__body">
                {`class User {
    id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    greet() {
        console.log("Hello", this.name);
    }
}

const user = new User(1, "Alex");
user.greet(); // Hello Alex`}
            </pre>

            <h4 className="lang__h4">Модификаторы доступа</h4>

            <pre className="lang__body">
                {`class User {
    public name: string;
    private id: number;
    protected role: string;

    constructor(id: number, name: string, role: string) {
        this.id = id;
        this.name = name;
        this.role = role;
    }

    getId() {
        return this.id; // доступно внутри класса
    }
}

const user = new User(1, "Alex", "admin");
console.log(user.name); // ✅ public
console.log(user.id);   // ❌ private
console.log(user.role); // ❌ protected`}
            </pre>

            <h4 className="lang__h4">Readonly свойства</h4>

            <pre className="lang__body">
                {`class User {
    readonly id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }
}

const user = new User(1, "Alex");
user.id = 2; // ❌ ошибка`}
            </pre>

            <h4 className="lang__h4">Сокращённая запись в конструкторе</h4>

            <pre className="lang__body">
                {`class User {
    constructor(
        public id: number,
        public name: string,
        private role: string
    ) {}

    getRole() {
        return this.role;
    }
}

const user = new User(1, "Alex", "admin");`}
            </pre>

            <h4 className="lang__h4">Наследование</h4>

            <pre className="lang__body">
                {`class Person {
    name: string;
    constructor(name: string) {
        this.name = name;
    }

    greet() {
        console.log("Hello", this.name);
    }
}

class Admin extends Person {
    role: string;

    constructor(name: string, role: string) {
        super(name);
        this.role = role;
    }

    showRole() {
        console.log(this.role);
    }
}

const admin = new Admin("Alex", "admin");
admin.greet();     // Hello Alex
admin.showRole();  // admin`}
            </pre>

            <h4 className="lang__h4">Абстрактные классы</h4>

            <pre className="lang__body">
                {`abstract class Animal {
    abstract makeSound(): void;

    move() {
        console.log("Moving...");
    }
}

class Dog extends Animal {
    makeSound() {
        console.log("Woof!");
    }
}

const dog = new Dog();
dog.makeSound(); // Woof!
dog.move();      // Moving...`}
            </pre>

            <h4 className="lang__h4">Статические свойства и методы</h4>

            <pre className="lang__body">
                {`class Helper {
    static version = "1.0";

    static log(message: string) {
        console.log(message);
    }
}

console.log(Helper.version); // 1.0
Helper.log("Hello");          // Hello`}
            </pre>

            <h4 className="lang__h4">Generic классы</h4>

            <pre className="lang__body">
                {`class Box<T> {
    value: T;
    constructor(value: T) {
        this.value = value;
    }

    getValue(): T {
        return this.value;
    }
}

const numBox = new Box<number>(123);
const strBox = new Box<string>("hello");`}
            </pre>

            <h4 className="lang__h4">Когда использовать классы</h4>

            <ul className="lang__ul">
                <li className="lang__li">
                    Когда нужны объекты с методами и состоянием
                </li>
                <li className="lang__li">Для наследования и полиморфизма</li>
                <li className="lang__li">
                    Для абстрактных базовых классов и интерфейсов
                </li>
                <li className="lang__li">Для Generic структур</li>
            </ul>

            <div className="lang__body">
                <strong>💡 Совет:</strong> В TypeScript классы часто комбинируют
                с интерфейсами и generics для безопасного, расширяемого
                OOP-кода.
            </div>
        </>
    );
}
