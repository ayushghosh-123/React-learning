function makechai(type: string, cups: number) {
    console.log(`Making ${cups} cups of ${type}`)
}

makechai("Masala", 2)

function getChaiPrice():string {
    return "25 Rupees"
}

function makeOrder(order: string){
    if (!order) return null
    return order
}

function logChai(): void{
    console.log("chai is ready")
}

// function orderChai(type?: string){

// }

function orderChai(type: string = "Masala"){
    
}

function createChai(order: {type: string, sugar: number, size: "small" | "large"}):number {
    return 4
}