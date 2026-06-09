let input = [ {id: 1, category: "electronics", price: 100}, {id: 2, category: "clothes", price: 50}, 
    {id: 3, category: "electronics", price: 200} ];

let output = {};

for(let i=0; i<input.length; i++)
{
    let category = input[i].category;
    let price = input[i].price;

    if(output[category])
        output[category] += price;
    else
        output[category] = price;
}
console.log(output);