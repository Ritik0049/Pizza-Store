const express = require('express');
const router = express.Router();

const pizzas = [
 {
 "id": 1,
 "name": "Margherita",
 "description": "Classic pizza with tomato sauce, mozzarella, and basil",
 "price": 12.99,
 "category": "Vegetarian",
 "ingredients": ["tomato sauce", "mozzarella", "basil"],
 "available": true
 },
 {
 "id": 2,
 "name": "Pepperoni",
 "description": "Classic pizza with pizza dough, shredded mozarella cheese and sliced pepperoni",
 "price": 18.99,
 "category": "Non-vegetarian",
 "ingredients": ["tomato sauce", "mozzarella cheese", "sliced pepperoni", "basil"],
 "available": true
 }
];

router.get("/", (req, res) => {
    res.send(pizzas);
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const filtering = pizzas.filter((pizza) => pizza.id === id);
  res.send(filtering);
});

router.post("/", (req, res) => {
  pizzas.push({
     "id": req.query.id ? parseInt(req.query.id) : pizzas.length + 1,
     "name": req.query.name,
     "description":req.query.description,
     "price": parseFloat(req.query.price),
     "category": req.query.category,
     "ingredients": req.query.ingredients ? req.query.ingredients.split(",") : [],
     "available": req.query.available ? req.query.available === "true" : true
  });
  res.status(201).send({ success: true, message: "pizza added successfully"});
});

router.put("/:id", (req, res) => {
   const id = parseInt(req.params.id);
   const filtering = pizzas.filter((pizza) => pizza.id === id);
   if(filtering.length > 0){
    let filt = filtering[0];
    let name = req.query.name;
    let description = req.query.description;
    let price = req.query.price;
    let category = req.query.category;
    let ingredients = req.query.ingredients;
    let available = req.query.available;

    if(name){
        filt.name = name;
    }
      if(description){
        filt.description = description;
    }
      if(price){
        filt.price = parseFloat(price);
    }
      if(category){
        filt.category = category;
    }
      if(ingredients){
        filt.ingredients = ingredients.split(",");
    }
      if(available){
        filt.available = available === "true";
    }

    pizzas.filter((pizza) => pizza.id !== id);
    pizzas.push(filt);
    res.status(200).send({ success: true, message: "item updated successfully"})
   }

   res.status(404).send({ success: false, message: "item not found"})
});

router.delete("/:id", (req, res) => {
    const id = req.params.id;
    const deletion = pizzas.filter((pizza) => pizza.id !== id)
    res.status(200).send({ success: true, message: "deleted successfully"}, deletion)
})

module.exports = router;