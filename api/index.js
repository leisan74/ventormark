const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

const publicDir = path.join(process.cwd(), "public");

app.get("/output.json", (req, res) => {
  const data = fs.readFileSync(
    path.join(publicDir, "output.json"),
    "utf8"
  );

  res.type("text/plain").send(data);
});

app.get("/token", (req, res) => {
  const data = fs.readFileSync(
    path.join(publicDir, "token.json"),
    "utf8"
  );

  res.type("text/plain").send(data);
});

module.exports = app;