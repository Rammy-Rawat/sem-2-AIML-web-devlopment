const fs = require("fs");

const file = "student.txt";

fs.writeFile(file, "Name: rammy\nCourse: AIML", (err) => {
    if (err) return console.log(err);

    console.log("File created");

    fs.readFile(file, "utf8", (err, data) => {
        if (err) return console.log(err);

        console.log("Data:", data);

        fs.appendFile(file, "\nCollege: ABES", (err) => {
            if (err) return console.log(err);

            console.log("File updated");

            fs.readFile(file, "utf8", (err, data) => {
                if (err) return console.log(err);

                console.log("Updated data:", data);

                fs.unlink(file, (err) => {
                    if (err) return console.log(err);

                    console.log("File deleted");
                });
            });
        });
    });
});
