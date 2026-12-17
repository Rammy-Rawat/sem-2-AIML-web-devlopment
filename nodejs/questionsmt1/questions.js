// console.log("Start");
// setTimeout(() => {
//   console.log("This runs after 2 seconds");
// }, 2000);
// Process.nextTick(()=>{
//     console.log("done")
// })
// console.log("End");
const EventEmitter = require("events")
const se = new EventEmitter();
se.on('studentregister',(name,roll)=>{
    const.log("student name:-${name} and roll is ${roll}")
})
