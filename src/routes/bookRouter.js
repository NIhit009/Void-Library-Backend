const bookRouter = require("express").Router();
const bookController = require("../controller/bookController");

bookRouter.get("/getAll", bookController.getAllBooks);

module.exports = bookRouter;