// to restore mongodb to the server 

// mongorestore --db inventory_db inventory 
//  mongorestore --db newdbname  path_of_data 

db.product.find({brand_name:"Denny"})

// if you want to know how many documents scaned so you can find the result 

db.product.find({brand_name:"Denny"}).explain('executionStats')

// create index  --> ?? on brand_name?? 0-> speed up search 

// I need to check the indexes created on one collection ??


db.getCollectionInfos({"name": "product"})


// create index on brand_name ???

db.product.createIndex({brand_name:1 })