let response: any = '42'
let numberlength: number = (response as string).length // forcefull assertion

type book = {
    name: string
}

let bookString = '{"name":"who moved my chees"}'

let bookObject = JSON.parse(bookString) as book

console.log(bookObject)

const inputelement = document.getElementById('username') as HTMLInputElement // type assertion 

let value: any

value = 'chai'
value = [1, 2, 3]
value = 2.5
value.toUpperCase()

let newvalue:unknown
newvalue = 'chai'
newvalue = [1, 2, 3]
newvalue = 2.5

if (typeof newvalue === 'string'){
    newvalue.toUpperCase()
}

// try catch block

try {
    
} catch (error:any) {
    if(error instanceof Error){
        console.log(error.message)
    }
    console.log("Error", error)
}

const data:unknown = "chai and code"
const  strData: string = data as string

type Role = 'admin' | 'user' |'Superadmin'

function redirectBasedRole(role:Role): void{
    if(role === 'admin'){
        console.log('redirectig to admin dashboard')
        return
    }
    if(role === 'user'){
        console.log('redirecting to user dashboard')
        return
    }
    role
}

function neverReturn():never{
    while(true){
        
    }
}