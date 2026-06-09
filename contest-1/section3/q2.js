const fs = require('fs');

fs.readFile('marks.json', 'utf-8', function(err, data) {
    if (err) {
        console.log("Error reading file");
        return;
    }

    data = JSON.parse(data);

    let highest = 0, lowest = 100, sum = 0;

    for (let i = 0; i < data.length; i++) 
    {
        if (data[i].marks > highest)
            highest = data[i].marks;
        if (data[i].marks < lowest)
            lowest = data[i].marks;
        sum += data[i].marks;
    }

    fs.writeFile('report.txt', `Highest marks: ${highest}\nLowest marks: ${lowest}\nAverage marks: ${sum / data.length}`, 'utf-8', function(err) 
    {
        if(err)
            console.log("Error writing file");
        else
            console.log("Results written to file");
    }
    );
});