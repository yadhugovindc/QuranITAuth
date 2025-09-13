const mongoose=require('mongoose');
const connectionString=process.env.URI

mongoose.connect(connectionString).then(()=>{
  console.log("mongoDB connected successfully");
  
})
.catch((err)=>{
  console.log('failed mongodb connection');
})