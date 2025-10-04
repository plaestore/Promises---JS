// Example 1: A simple login system using Promises
// ------------------------------------------------
// function loginUser(userName, password){
//     return new Promise((resolve, reject) =>{
//         if(userName === "admin" && password === 1234){
//             resolve('Login successful')
//         }else{
//             reject('Invalid credentials')
//         }
//     })   
// }

// // Calling the login function
// loginUser("admin", 1234).then((message) => {
//     console.log('This is the then ' + message)
// }).catch((message) => {
//     console.log('This is the catch ' + message)
// })


// Example 2: Stock checking system using Promises
// ------------------------------------------------

// Products array with name and available quantities
const product = [
    {name: "Laptop", quantities: 0},
    {name: "Batteries", quantities: 3},
    {name: "Cars", quantities: 5}
]

// Function to check stock availability
function checkStock(productName, quantity){
    return new Promise((resolve, reject) => {
        // Find the product by its name
        const item = product.find(product => product.name === productName)

        // If product is not found in the list
        if (!item){
            reject('Item not found')
        }
        // If product is available but stock is less than or equal to requested quantity
        else if(item.quantities <= quantity){
            resolve('Order placed successfully')
        }
        // If stock is not enough for the requested quantity
        else{
            reject('Not enough stock')
        }
    })
}

// Test 1: Try to order 3 Laptops (Laptop stock = 0)
checkStock("Laptop", 3).then((message) => {
    console.log('This is the then ' + message)
}).catch((message)=> {
    console.log('This is the catch ' + message)
})

// Test 2: Try to order 3 Cars (Car stock = 5)
checkStock("Cars", 3).then((message) => {
    console.log('This is the then ' + message)
}).catch((message)=> {
    console.log('This is the catch ' + message)
})
