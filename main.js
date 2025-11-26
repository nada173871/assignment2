// assinment 2 //

//1-
// function x() {
//     console.log(__dirname);
//     console.log(__filename);

// }
// x()

//2-
// const path = require("node:path")
// function x() {
//     console.log(path.basename(__filename));
// }
// x()

//3-
// const path = require("node:path");
// function x() {
//   console.log(
//     path.format({
//       root: "C:\\",
//       dir: "C:\\Users\\bebawy\\OneDrive\\Desktop",
//       base: "Assignment2",
//       ext: "",
//       name: "Assignment2",
//     })
//   );
// }
// x();

//4-
// const path = require("node:path");
// function x() {
//     console.log(path.extname(__filename));
// }
// x()

//5-
// const path = require("node:path");
// function x() {
//     console.log(path.parse(path.basename(__filename)));
// }
// x()

//6-
// const path = require("node:path");
// function x() {
//     console.log(path.isAbsolute(__dirname));
//     console.log(path.isAbsolute(`C:\\Users\\bebawy\\OneDrive\\Desktop\\Assignment2`));
// }
// x()

//7-
// const path = require("node:path");
// function x() {
//     console.log(path.join(__dirname , "Test" , "Task.js"));
//     console.log(path.join("Test" , "Task.js"));
// }
// x()

//8-
//  const path = require("node:path");
//  function x() {
//     console.log(path.resolve("index.js"));
//  }
//  x()

//9-
// const path = require("node:path");
// function x() {
//     console.log(path.join("folder1", "folder2/main.js"));
// }
// x()

//10-
// const path = require("node:path")
// const fs = require("node:fs")
// const filePath = path.resolve("./image.jpg")

// if (fs.existsSync(filePath)) {
//     fs.unlink(filePath, (error)=>{
//         console.log(error);
//     })
// }

//11-
// const path = require("node:path");
// const fs = require("node:fs");
// const distFile = path.resolve("./distfile");
// function x() {
//   try {
//     if (!fs.existsSync(distFile)) {
//       fs.mkdirSync(distFile, { recursive: true });

//     }
//     console.log("Succes");
//   } catch (error) {
//     console.log("Failed");
//   }
// }
// x()

//12-
//مش عارفه ايه الاصح + مش فاهمه اوى ال listeners

// const {EventEmitter} = require("node:events")
// const event = new EventEmitter

// event.once("start" , (data)=>{
//     console.log( event.listeners ("Welcome event triggered!"));
// })
// event.emit( "start")

//  const {EventEmitter} = require("node:events")
//  const event = new EventEmitter

//  event.once("start" , (data)=>{
//      console.log( "Welcome event triggered!");
//  })
//  event.emit( "start")

//  const {EventEmitter} = require("node:events")
//  const event = new EventEmitter

//  event.prependOnceListener("start" , (data)=>{
//      console.log(  "Welcome event triggered!");
//  })
//  event.emit( "start")

//13-
// const {EventEmitter} = require("node:events")
//   const event = new EventEmitter

//   event.on("login" , (userName)=>{
//     console.log(`User Logged in ${userName}`);

//   })

//   event.emit("login" , "Ahmed")

//14-
// const path = require("node:path");
// const fs = require("node:fs");

// try {
//     const fileName = path.resolve("./notes.txt");

// const result = fs.readFileSync(fileName, { encoding: "utf-8", flag: "r" });

// console.log(result);
// } catch (error) {
//     console.log(error);

// }

//15-
// const path = require("node:path");
// const fs = require("node:fs");
// const { log } = require("node:console");

// const fileName = path.resolve("./async.txt");

// fs.writeFile(fileName , " content : Async save" ,{encoding: "utf-8" , flag: "w"} ,(error)=>{
// if (error) {
//     console.log(error);
// }
// })

//16-
// const path = require("node:path")

// const fs = require("node:fs")

// const fileName = path.resolve("./notes.txt")

// console.log(fs.existsSync("notes.txt"));

//17-

// const os = require("node:os")

// console.log(os.arch(__dirname));

// console.log(os.platform());
