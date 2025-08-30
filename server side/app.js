const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const apiRouter = require("./api/apiRouter");

//PORT
const PORT = 3000;
//configure body parser
const jsonParser = bodyParser.json();
const urlEncodedParser = bodyParser.urlencoded({ extended: false });
app.use(jsonParser);
app.use(urlEncodedParser);

//configure cors
app.use(cors());

//config the router
app.use("/api", apiRouter);

//get
app.get("/", (req, res) => {
  res.send("Server is connected.");
});

app.listen(PORT, () => {
  console.log("server is connected.......");
});
