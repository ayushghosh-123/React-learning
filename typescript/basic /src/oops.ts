// all about oops 

class Chai {
    flavour: string;
    constructor(flavour: string, price: number){
        this.flavour = flavour
        console.log(this)
    }
}

const masalaChai = new Chai("Ginger", 20)
masalaChai.flavour = "masala"

// access modifier

class ChaiTypo {
    public flavour: string = "Masala"

    private ScreteIngrediants = "Cardamon"

    reveal(){
        return this.ScreteIngrediants
    }

    protected shopName = "Chai Corner"
}

class Shop{
    protected shopName= "Chai corner"
}

class Branch extends Shop{
    getName(){
        return this.shopName //ok
    }
}


class Walet {
    #balance = 100
    getBalance(){
        return this.#balance
    }
}

const w = new Walet()

class Cup {
    readonly capacity : number = 250

    constructor(capacity: number){
        this.capacity = capacity
    }
}


class ModernChai{
    private _sugar = 2

    get sugar(){
        return this._sugar
    }

    set sugar(value: number){
        if (value > 5) throw new Error("Too sweet")
        this._sugar = value
    }
}

const c = new ModernChai()
c.sugar = 3

class Ekchai{
    static shopName = "Chaicode caffe"

    constructor(public flavour: string){

    }
}

console.log(Ekchai.shopName)

abstract class Drink{
    abstract make(): void
}

class Mychai extends Drink{
    make(){
        console.log('Brewing chai')
    }
}

class Heater{
    heat(){

    }
}

class ChaiMaker{
    constructor(private heater: Heater){}
    make(){
            this.heater.heat
        }
}