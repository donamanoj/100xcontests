const transactions = [ {user: "A", amount: 100}, {user: "B", amount: 200}, {user: "A", amount: 50} ];
let result = {};

for(let i=0; i<transactions.length; i++)
{
    let user = transactions[i].user;
    let amt = transactions[i].amount;

    if(result[user])
        result[user] += amt;
    else
        result[user] = amt;
}
console.log(result);