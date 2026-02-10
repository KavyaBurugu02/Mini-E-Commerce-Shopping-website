Project : Mini Frontend E-Commerece website
Feature:
1.Mock login
  --Use enters email and logs in.
  --No Password validation
  --Login state stored in context

2.Products listing
--show static products from a local js file
--each product should have name,image related to that product ,price, and add to cart button
3.Cart Management
--user can add multiple products
--cart should update dynamically
--show total price
4.Address Input
--user enter delivery address in cart page
--Address stored temporarity in state
5.Order placement
--On clicking on "place order":
     cart items  + address should be saved as an order
     cart is cleared 
6.Orders page 
shows list of placed orders
     --Each Order shows:
     Products
     Total amount
     Delivery date : order date + 5 days
Contraints
1. Frontend only
2.No backend
3.No payment Integrations
4.User react context API
5.Use local storage for persistance