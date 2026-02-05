enum Cupsize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = Cupsize.LARGE

enum Status {
    PENDING = 100,
    SERVED,
    CANCELLED
}

enum ChaiType {
    MASALA = "masla",
    GINGER = "genger"
}

function makechai (type: ChaiType){
    console.log(`Making: ${type}`)
}

makechai(ChaiType.GINGER)