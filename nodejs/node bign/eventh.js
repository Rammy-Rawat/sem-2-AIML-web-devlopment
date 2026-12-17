const EventEmitter = require('events')
const ud = new EventEmitter();

ud.on("message",(name)=>{
    console.log("hello "+name);
});
ud.on("exit",(name)=>{
    console.log("bye "+name);
});
ud.emit("message"," Rammy ");
ud.emit("exit"," Rammy");
