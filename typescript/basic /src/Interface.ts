type ChaiOrder = {
    type: string;
    sugar: number;
    strong: boolean
}


function makeChai(order: ChaiOrder){
    console.log(order)
}

function serveChai(order: ChaiOrder){
    console.log(order)
}


// type Cupsize = "small" | "large" ---> customized data can be not insert in type

interface Capsize {
    size: "small" | "large"
}


class Chai implements Capsize{
    size: "small" | "large" = 'large';
}

type Response = {ok: true} | {ok: false}

// class myRes implements Response{
//     ok: boolean = true
// }

type TeaType = 'masala' | 'ginger' |'lemon'

function  orderChai(t: TeaType){
    console.log(t)
}

type BaseChai = {
    teaLevees: number
}

type Extra = {
    masala : number
}

type MalaChai = BaseChai & Extra


const cup: MalaChai = {
    teaLevees: 2,
    masala: 1,
};

type User = {
    username: string;
    bio?: String
}

const u1: User = {
    username: "Anus"
}

const u2: User = {
    username: "Hies",
    bio: "Hitesh.ai"
}


type Config = {
    readonly appName: string
    version: number
}


const cfg: Config ={
    appName: "Masterji",
    version: 1
}

// cfg.appName = "Alubhate"