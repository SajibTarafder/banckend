// 1 e 
const express = require('express');
// 2 e korichi cors add korichi
const cors = require('cors');
// 3 pore mongocliend add korichi
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
// 1 e korichi
const app =express()
const port =process.env.PORT || 3000;

// middleware 2 e korichi cors
app.use(cors());
// 1 ekorichi
app.use(express.json());


// simpleDBuser
// ssGnGSlC3tgTIjRA password mongodb theke ai url new doct
const uri = "mongodb+srv://simpleDBuser:ssGnGSlC3tgTIjRA@cluster0.jmy97e9.mongodb.net/?appName=Cluster0";

//3 e korichi Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// 1 e korichi
app.get('/',(req,res)=>{
    res.send('Simple crud server is running')
})

//3 e korichi function mongoDB er jonno
async function run() {
   try{
    await client.connect()

    const userDB =client.db('users');
    const usersCollection =userDB.collection('users')
   

// 
app.get('/users',async(req,res)=>{
    const cursor =usersCollection.find()
    const result =await cursor.toArray()
    res.send(result);

})
// get database related api here single data
app.get('/users/:id',async(req,res)=>{
    const id =req.params.id;
    console.log('need user with id',id);
    const query ={_id: new ObjectId(id)}
    const result =await usersCollection.findOne(query)
    res.send(result)
})

    // add database related api here
    app.post('/users',async(req,res) =>{
        const newUser =req.body;
        console.log('hitting the users post api',newUser)
        const result =await  usersCollection.insertOne(newUser);
        res.send(result);
    })
    // patch database related api here
    app.patch('/users/:id',async(req,res)=>{
        const id=req.params.id;
        const updatedUser =req.body;
        console.log('to update',id,updatedUser)
        const query ={_id:new ObjectId(id)}
        const update ={
            $set:{
                name:updatedUser.name,
                email:updatedUser.email
            }
        } 
        const options ={}
        const result=await usersCollection.updateOne(query,update,options)
        res.send(result)

    
    })


    // delete dataabase related api here
    app.delete('/users/:id',async(req,res)=>{
       const id =req.params.id;
       const query ={_id: new ObjectId(id)}
       const result =await usersCollection.deleteOne(query)
       res.send(result)
    })

   await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
   }
   finally{

   } 
}
run().catch(console.dir)

// 1 e korichi
app.listen(port,()=>{
    console.log(`simple crud server is running on port ${port}`)
})