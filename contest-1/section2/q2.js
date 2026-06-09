let input = [ {id: 1, name: "Alice"}, {id: 2, name: "Bob"}];
let output = {};

for(let i=0; i<input.length; i++)
{
    let id = input[i].id;
    let name = input[i].name;
    output[id] = name;
}
console.log(output);