// interface 

interface Chai{
    flavour: string
    price: number
}

const masala:Chai = {
    flavour: "masla",
    price: 30
}

interface shop{
    readonly id: number
    name: string
}

const s: shop = {
    id: 1,
    name: "Chaicode caffe"
}

interface DiscountCalculation{
    (price: number): number
}

const apply50: DiscountCalculation = (p) => p * 0.5

interface TechMachine{
    start(): void
    stop(): void
}

const machine: TechMachine = {
    start() {
        console.log("start")
    },
    stop() {
        console.log("stop")
    },
}

interface Chairatings{
    [flavour: string]: number

}

const ratings: Chairatings = {
    masala: 4.5,
    ginger: 4.6
}

interface User{
    name: string
}

interface User{
    age: number
}

const u: User ={
    name: "Ayush",
    age: 365
}

interface A { a : string}
interface B { b: string}

interface C extends A, B {
    
}

// generics

function wrapInArray<T>(item:T): T[]{
    return [item]
}


wrapInArray("masala")
wrapInArray(42)
wrapInArray({flavour: 'Ginger'})


function pair<A,B>(a: A, b:B): [A, B]{
    return [a, b]
}

pair("masala", 20)
pair("masla", {
    flavour: "Ginger"
})

interface Box<T>{
    content: T
}

const numberBox: Box<number> = {
    content: 10
}

const numberBoxCup: Box<string> = {
    content: "Ayush "
}