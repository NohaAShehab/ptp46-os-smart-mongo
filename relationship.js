// bsonType:number , minimum:10, maximum:100, enum:["Sdf", "sffs"]

// unique constraint .. fk constriant  ---> compare input data with exisiting data 


// mongo don't apply any referential integrity , no unique in the mongo


db.instructors.updateOne(
    {_id:7}, 
    {
        $set: {
            name:"Ahmed", 
            'address.city' : "Cairo",
            'courses.0':"Python", 
            "profile.pic":"abccc"
        }
    }
)


// relationships


// 1 to 1 document embedding 

// 1 to m  --> 
    // 1- m few  -->embedding 

    // 1- m Many ===> product, reviews (if you used embedding to save reviews of the product 
   //  in the product document  --> size of product document will be increased)


   // M-M relationship


   /**
    * 
    * 
    * students:  [ {name:"noha", courses: 
    * [
    *   {_id:1, name:"python",maxGrade:100},
    *  {_id:1, name:"django",maxGrade:100},
    *  {_id:1, name:"mongo",maxGrade:100},
    *  {_id:1, name:"kubernates",maxGrade:100},
    * ]
    * },
    * {name:"ali", courses: 
    * [
    *   {_id:1, name:"python",maxGrade:100},
    *  {_id:1, name:"django",maxGrade:100},
    *  {_id:1, name:"mongo",maxGrade:100},
    *  {_id:1, name:"kubernates",maxGrade:100},
    * ]
    * } 
    * ,
    * {name:"omar", courses: 
    * [
    *   {_id:1, name:"python",maxGrade:100},
    *  {_id:1, name:"django",maxGrade:100},
    *  {_id:1, name:"mongo",maxGrade:100},
    *  {_id:1, name:"kubernates",maxGrade:100},
    * ]
    * }
    * 
    * ]  // all the student information --> existing in the same place (good)
    * 
    */  // get information of students who are studing python ? update python  (bad )

    /**
     * courses:
     * 
     * [
     *   {_id:1, name:"python", students: [{}, {}, {}, {}]}
     *  {_id:2, name:"mongo", students: [{}, {}, {}, {}]}
     * 
     * ]
     * 
     * 
     */

    /**
     * 
     * NO SQL ==> Not Only SQL
     * 
     */

    // ************ many to many  ****************
    // referencing -->?


/************** Option 01 ********************** */
    // 1- colleciton courses: [{_id:1, name:"python"}, {_id:2, name:"mongo"}, {}, {}]

    // 2- collection students : [{_id:1, name:"test"}, {}, {}]

    // 3- collection student_course: [{std_id:1, course_id:1, grade:100}, {}, {}]  I need to make joins



/****************** option 02 ************* */
// based on data access scenario 
// 1- colleciton courses: [{_id:1, name:"python"}, {_id:2, name:"mongo"}, {}, {}]

// most of the hits  >>> students and their courses 

// collection students : [{_id:1, name:"test" , courses:[3,2,8]}, {}, {}]

/* collection students : [{_id:1, name:"test" , 
                        courses:[{_id:1, name:'python'}, {}]}, 
{}, {}]  */

// info of the internal embedded object 90% couldn't be change .. readonly 

// colleciton courses: [{_id:1, name:"python", students: [{_id:1, name:"test"}, {}]}, {_id:2, name:"mongo"}, {}, {}]





db.subjects.insertMany([
    {_id:1, name:"Python", maxGrade:100},
    {_id:2, name:"Mongo", maxGrade:100},
    {_id:3, name:"Cloud", maxGrade:100},
    {_id:4, name:"Ruby", maxGrade:100}
])



db.instructors.updateOne(
    {_id:8}, 
    {
        $set: {subjects:[3,5]}
    }
);

db.instructors.updateOne(
    {_id:9}, 
    {
        $set: {subjects:[1,2]}
    }
);

db.instructors.updateOne(
    {_id:8}, 
    {
        $set: {subjects:[3,5]}
    }
);

db.instructors.updateOne(
    {_id:2}, 
    {
        $set: {subjects:[2,3,4]}
    }
);


// display the instructor name and subject names they teach ??

db.instructors.find(
    { subjects: {$exists: true}},
    {
        firstName:1,
        subjects:1 
    }
)

// Noha , courses: [python, django ]




db.instructors.find(
    { subjects: {$exists: true}},
    {
        firstName:1,
        subjects:1 
    }
).forEach(element => {
    print(`name=${element.firstName}, courses: ${element.subjects}`)
});



// get subjectname via ids
db.instructors.find(
    { subjects: {$exists: true}},
    {
        firstName:1,
        subjects:1 
    }
).forEach(element => {
    courses = element.subjects
    // print(courses)
    allcourses = ""
    courses.forEach((subject)=>{
        ss = db.subjects.findOne({_id:subject}, {name:1, _id:0})
        if (ss){
         allcourses += ` ${ss.name}`
        }
    })

//    print(allcourses)
    print(`id= ${element._id} ,name=${element.firstName}, courses: ${allcourses}`)
});



///


allsubjects = db.subjects.find({}, {_id:1, name:1}).toArray()


db.instructors.find(
    { subjects: {$exists: true}},
    {
        firstName:1,
        subjects:1 
    }
).forEach(element => {
    courses = element.subjects
    allcourses = ""
    courses.forEach((subject)=>{
        // search inside allsubjects array 
        ss = allsubjects.find(subb => subb._id== subject)
        if (ss){
         allcourses += ` ${ss.name}`
        }
    })

//    print(allcourses)
    print(`id= ${element._id} ,name=${element.firstName}, courses: ${allcourses}`)
});





























































