const chai = {
    name: "Masala Chai",
    price: 20,
    isHot: true
}


let tea: {
    name: string;
    price: number;
    isHot: boolean
}

tea = {
    name: "Ginger Tea",
    price: 25,
    isHot: true
}

type Tea = { 
    name: string;
    price: number;
    ingrediants: string[]
}


const addrakChai : Tea = {
    name: "Adrak chai",
    price: 25,
    ingrediants: ["ginger", "tea leaves"] 
}

type Cup = {
    size: string
}

let smallcup:Cup = { size: "200ml"}

let bigCup = {
    size: "500Ml",
    material: "steel"
}

smallcup = bigCup

type User = {
    username: string
    password: string
}

const u: User = {
    username: "chaicode",
    password: "123"
}

type Item = {
    name : string,
    quantity: number
}

type Address = {
    street: string,
    pin: number 
}

type Order = {
    id: string,
    items: Item[],
    address: Address
}

// type Chai = {
//     name: string;
//     price: number;
//     isHot: boolean
// }

// const updateChai = (updates: Partial<Chai>) => {
//     console.log("Updating with chai with", updates)
// }

// updateChai({price: 25})
// updateChai({isHot: false})
// updateChai({})

type ChaiOrder = {
    name?: string
    quantity?: number
}

const placeOrder = (order: Required<ChaiOrder>) => {
    console.log(order)
}

placeOrder({ 
    name: "Masala",
    quantity: 2
})

type Chai = {
    name: string,
    price: number,
    isHot: boolean,
    ingrediants: string[]
}

type BasicChaiInfo = Pick<Chai, "name" | "price">

const chaiInfo : BasicChaiInfo = {
    name: "Lemon Tea",
    price: 30
}