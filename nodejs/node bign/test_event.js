const EventEmitter = require('events')
const classtest = new EventEmitter();

classtest.on("math",(q)=>{
    console.log("there will be - ",q," in this math exam")
})
classtest.on("science",(q)=>{
    console.log("there will be - ",q," in this science exam")
})
classtest.emit("math",15)
classtest.emit("science",10)