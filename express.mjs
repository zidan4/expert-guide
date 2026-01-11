import express from "express";

const app = express();
app.use(express.json());

app.get("/:id", (req, res) => {
  const {params:{id}} = req;
  const parsedId = parseInt(id)
  if(isNaN(parsedId)) {
    return res.status(400).send("invalid request")
  };
  const foundId = data.find(user => user.id === id);
  if(!foundId) {
    return res.status(400).send("not found")
  };
  return res.send(foundId)
});

//app.put is used to modify the whole database
app.put("/", (req,res) => {
  const { body, params:{id} } = req;
  const parsedId = parseInt(id)
  if(isNaN(parsedId)) return res.status(400).send("Not Found");
  const foundUserIndex = data.findIndex( user => user.id === id );
  if( foundUserIndex === -1 ){
    return res.status(400).send("User Not Found"");
  };
  data[foundUserIndex] = { id : parsedId, ...body }
  retutn res.status(201)
});

const post = process.env.PORT || 3000;
app.listen( post, () => {
  console.log("logged in")
});
