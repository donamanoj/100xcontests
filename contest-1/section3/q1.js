const fs = require('fs');

fs.readFile('users.json','utf-8', (err, data) => 
{
    if(err)
        console.log("Error reading file");
    
    else
        data = JSON.parse(data);
        const emails = [];
        for(let i=0; i<data.length; i++)
        {
            emails.push(data[i].email);
        }
        fs.writeFile('emails.txt', emails.join('\n'), 'utf-8', (err) => 
        {
            if(err)
                console.log("Error writing file");
            else
                console.log("File written successfully");
        })
})