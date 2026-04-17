let obj1 = {
    name: "Ali",
    age: 17,
    isStudent: true,
    address: {
        city: "Tashkent",
        zip: 100000
    }
}

let obj2 = {
    hobby: "football",
    age: 18,
    isStudent: false,
    address: {
        country: "Uzbekistan"
    }
}

let newObj = Object.assign({}, obj1, obj2)

console.log("Новый объект:", newObj)



let keys = Object.keys(newObj)
console.log("Ключи:", keys)


let values = Object.values(newObj)
console.log("Значения:", values)


let arr = keys.concat(values)
console.log("Общий массив:", arr)


let types = {
    string: [],
    number: [],
    object: [],
    boolean: [],
}

types.string = arr.filter(item => typeof item === "string")
types.number = arr.filter(item => typeof item === "number")
types.boolean = arr.filter(item => typeof item === "boolean")
types.object = arr.filter(item => typeof item === "object")

console.log("Отфильтрованные типы:", types)