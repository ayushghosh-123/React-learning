let subs : number | string = '1M' // union concept

let apirequestSatus: 'pending' | 'sucesss' | 'error' = 'pending'

apirequestSatus = 'pending'

const orders = ['12', '20', '40', '28']

let currentorder: string | undefined 

for(let order of orders){
    if(order === '28'){
        currentorder = order
        break;
    }
    currentorder = '11'
}

console.log(currentorder)