function getChai(kind : string | number){
    if(typeof kind  === 'string'){
        return `Making ${kind} chai...`
    }
    return `Chai order: ${kind}`
}

function orderChai(size: 'small' | 'medium' | 'large' | number){
    if( size === 'small'){
        return `small cutting chai ...`
    }

    if ( size === 'medium' || size === 'large'){
        return `make extra chai`
    }

    return `chai order #${size}`
}

class KuladChai {
    serve() {
        return "Serving kulad chai";
    }
}

class CuttingChai {
    serve() {
        return "Serving cutting chai";
    }
}

function serveChai(chai: KuladChai | CuttingChai) {
    if (chai instanceof KuladChai) {
        return chai.serve();
    }

    if (chai instanceof CuttingChai) {
        return chai.serve();
    }
}

type ChaiOrder = {
    type: String
    sugar: number
}

function isChaiOrder(obj: any):obj is ChaiOrder{
    return (
        typeof obj === 'object' && obj !== null && typeof obj.type === 'string' && typeof obj.sugar === 'number'
    )
}

function serveOrder(item: ChaiOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} chai with ${item.sugar}`
    }
    return `serving custom chai: ${item}`
}

