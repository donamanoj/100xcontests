let input = { a: 0, b: null, c: "hello", d: undefined, e: 5 };
let output = {};

for(let i in input)
{
    if(input[i])
        output[i] = input[i];
}
console.log(output);