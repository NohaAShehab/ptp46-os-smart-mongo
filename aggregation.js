

/**
 * 
 *  Aggregate  -->  (read operations)
 * 1- do operaiton on one column --> aggregation functions, min, max, count
 * 2- do operation on several tables  --> joins 
 * 
 */

// --- in mongo ---> Aggregation 




// select * from ,,,

db.instructors.find()
db.instructors.find({_id: {$gt: 8}}, {})




// 
db.instructors.find()
db.instructors.aggregate([]) // aggregate array of pipelines ...



// db.instructors.find({_id: {$gt: 8}}, {})  id > 8 , documents id match condition > 8
//stages of pipeline 

db.instructors.aggregate([

    {
        $match : {_id:{$gt: 8}}
    } , // match conditon --> _id > 8 
])



// sort result of the firststage by firstName 


db.instructors.insertOne({
    _id: 5,
    firstName:"Noha",
    lastName: "Abdelhady"
})

db.instructors.aggregate([

    {
        $match : {_id:{$gt: 1}}
    } , // match conditon --> _id > 8 
    {
        $sort : {firstName:1, lastName:1}
    }, // second stage
])



////
db.instructors.aggregate([

    {
        $match : {_id:{$gt: 1}}
    } , // match conditon --> _id > 8 
    {
        $sort : {firstName:1, lastName:-1}
    }, // second stage
])

db.instructors.aggregate([

    {
        $match : {_id:{$gt: 1}}
    } , // match conditon --> _id > 8 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
])


// we need to apply projection on the returned data 


db.instructors.aggregate([
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1, lastName:1, salary:1 
        }
    }
])



db.instructors.aggregate([
    {
        $match : {_id: {$type: 'number'}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1, lastName:1, salary:1 
        }
    }
])

// select salary , salary*2 as net_salary from insturctors;
/// projection --> get specific fields you define ... 




db.instructors.aggregate([
    {
        $match : {_id: {$type: 'number'}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1,
            lastName:1, 
            salary:1 ,
            netSalary: {$multiply : ["salary", .8]}
        }
    }
])



db.instructors.aggregate([
    {
        $match : {_id: {$type: 'number'}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1,
            lastName:1, 
            salary:1 ,
            netSalary: {$multiply : [80, .8]}
        }
    }
])


// take the salary generated from the previous stage ,, and mutliply it with 0.8

db.instructors.aggregate([
    {
        $match : {_id: {$type: 'number'}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1,
            lastName:1, 
            salary:1 ,
            netSalary: {$multiply : ["$salary", .8]} // display value not in the original docments 
        }
    }
])


// select _id as emp_id , name , 


db.instructors.aggregate([
    {
        $match : {_id: {$type: 'number'}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1,
            lastName:1, 
            sal:"$salary" ,
            netSalary: {$multiply : ["$salary", .8]} // display value not in the original docments 
        }
    }
])


/// in sql --> create views , 







db.instructors.aggregate([
    {
        $match : {_id: {$type: 'number'}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1,
            lastName:1, 
            sal:"$salary" ,
            netSalary: {$multiply : ["$salary", .8]} // display value not in the original docments 
        }
    },  // stage 3 projection
    {
        $out: "filtered_insturctors"

    } // stage 4 ==> out --> save data to another place 
])




db.instructors.aggregate([
    {
        $match : {_id: {$type: 'number'}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1,
            lastName:1, 
            sal:"$salary" ,
            _id: 0, // don't do this --> mongo will create new ids for the output documents
            netSalary: {$multiply : ["$salary", .8]} // display value not in the original docments 
        }
    },  // stage 3 projection
    {
        $out: "filtered_insturctors2"

    } // stage 4 ==> out --> save data to another place 
])
////************************************************ */


/// group instructors by age 

db.instructors.aggregate([
    {
        $match : {age: {$exists:true}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
    {
        $project: {
            firstName:1,
            lastName:1, 
            age:1
        }
    },  // stage 3 projection
    {
       $group : {
        _id: "$age"  
       } // contains _id of group 
    } 
])


db.instructors.aggregate([
    {
        $match : {age: {$exists:true}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
      // stage 3 projection
    {
       $group : {
        _id: "$age"  ,
        countPerAge : {$sum:1 } // count the documents
       } // contains _id of group 
    } , 
    {
        $project: {
            "instructorAge": "$_id",
            countPerAge : 1
        }
    }
])


// total salaries for instructor per age 
db.instructors.aggregate([
    {
        $match : {age: {$exists:true}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
      // stage 3 projection
    {
       $group : {
        _id: "$age"  ,
        countPerAge : {$sum:1 }, // count the documents
        totalSalaries : {$sum :'$salary'},// total 
        avgSal: {$avg: '$salary'},
        minSal : {$min: '$salary'},
        maxSal: {$max: '$salary'}
       } // contains _id of group 
    } 
])


db.instructors.aggregate([
    {
        $match : {age: {$exists:true}}
    }, 
    {
        $sort : {lastName:-1, firstName:1}
    }, // second stage
      // stage 3 projection
    {
       $group : {
        _id: "$age"  ,
        countPerAge : {$sum:2 }, // count the documents then muliply by 2 
        totalSalaries : {$sum :'$salary'},// total 
        avgSal: {$avg: '$salary'},
        minSal : {$min: '$salary'},
        maxSal: {$max: '$salary'}
       } // contains _id of group 
    } 
])


/////////////////////////
// joins ?? get data from different collections 
db.instructors.aggregate([
    {
        $match : {subjects: {$type:'array'}}
    }, 
    {
       $lookup:{
            from: "subjects",
            localField: 'subjects', // fieldName in instructors collection
            foreignField:"_id",
            as: "subjects_information"
       }
    } 
])
////
db.instructors.aggregate([
    {
        $match : {subjects: {$type:'array'}}
    }, 
    {
       $lookup:{
            from: "subjects",
            localField: 'subjects', // fieldName in instructors collection
            foreignField:"_id",
            as: "subjects_information"
       }
    } ,
    {
        $project:{
            firstName:1, 
            lastName:1 , 
            subjects_information:1 
        }
    }
])

//

db.instructors.aggregate([
    {
        $match : {subjects: {$type:'array'}}
    }, 
    {
       $lookup:{
            from: "subjects",
            localField: 'subjects', // fieldName in instructors collection
            foreignField:"_id",
            as: "subjects_information"
       }
    } ,
    {
        $project:{
            firstName:1, 
            lastName:1 , 
            subjects_information:1 
        }
    },
     {
        $project:{
            firstName:1, 
            lastName:1 , 
            subjects_information:"$subjects_information.name"
        }
    }
])




//////////////////


db.instructors.aggregate([
    {
        $match : {subjects: {$type:'array'}}
    }, 
    {
       $lookup:{
            from: "subjects",
            localField: 'subjects', // fieldName in instructors collection
            foreignField:"_id",
            as: "subjects_information"
       }
    } ,
     {
        $project:{
            firstName:1, 
            lastName:1 , 
            subjects_information:"$subjects_information.name"
        }
    }
])

///

db.instructors.aggregate([
    {
        $match : {subjects: {$type:'array'}}
    }, 
    {
       $lookup:{
            from: "subjects",
            localField: 'subjects', // fieldName in instructors collection
            foreignField:"_id",
            as: "subjects_information"
       }
    } ,
     {
        $project:{
            firstName:1, 
            lastName:1 , 
            subjects_information:"$subjects_information.1"
        }
    }
])

///////////////////////////
// $arrElemAt: [anyarr, 0] == return first object in the array 





















































































