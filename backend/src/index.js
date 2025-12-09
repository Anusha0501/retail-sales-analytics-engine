const express = require("express");
const cors = require("cors");
const { loadSalesData } = require("./utils/loadData");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

loadSalesData();

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
