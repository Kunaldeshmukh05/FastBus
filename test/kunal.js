// fetch('https://jsonplaceholder.typicode.com/posts/1')

// .then(async(data)=>{
//   if(data.status = 200){
//     const response =  await  data
//     console.log(response)
//   }
// })

// .catch((error)=>{
//    if(error){
//     console.log(error)
//    }
// })


const promise = new Promise((resolve,reject)=>{

    const response = false;

    if(response==true){
        setTimeout(()=>{
            resolve("Promise is consume and resolved data received")
        },3000)
    }
    else{
        setTimeout((()=>{
            reject("Promise is rejected")
        }),3000)
    }
})

promise.then((data)=>{
    console.log("Promise received:",data)
})
.catch((error)=>{
    console.log("Promise is rejected",error)
})
.finally(()=>{
    console.log('operation completed: Finally')
})

const studentDataset = [
  {
    id: 101,
    name: "Emma Watson",
    age: 20,
    major: "Computer Science",
    gpa: 3.8,
    isEnrolled: true,
    courses: ["Data Structures", "Web Development", "Discrete Math"]
  },
  {
    id: 102,
    name: "Liam Smith",
    age: 22,
    major: "Mechanical Engineering",
    gpa: 3.4,
    isEnrolled: true,
    courses: ["Thermodynamics", "Calculus III", "CAD Design"]
  },
  {
    id: 103,
    name: "Sophia Martinez",
    age: 21,
    major: "Data Science",
    gpa: 3.9,
    isEnrolled: true,
    courses: ["Machine Learning", "Linear Algebra", "Python for Data"]
  },
  {
    id: 104,
    name: "Noah Johnson",
    age: 19,
    major: "Business Administration",
    gpa: 2.9,
    isEnrolled: false,
    courses: ["Marketing 101", "Microeconomics"]
  },
  {
    id: 105,
    name: "Olivia Brown",
    age: 23,
    major: "Biomedical Engineering",
    gpa: 3.6,
    isEnrolled: true,
    courses: ["Organic Chemistry", "Biomaterials", "Genetics"]
  },
  {
    id: 106,
    name: "Ethan Davis",
    age: 21,
    major: "Computer Science",
    gpa: 3.1,
    isEnrolled: true,
    courses: ["Database Systems", "Operating Systems", "Algorithms"]
  },
  {
    id: 107,
    name: "Ava Garcia",
    age: 20,
    major: "Psychology",
    gpa: 3.7,
    isEnrolled: true,
    courses: ["Cognitive Psych", "Statistical Methods", "Neuroscience"]
  },
  {
    id: 108,
    name: "Mason Rodriguez",
    age: 24,
    major: "Cybersecurity",
    gpa: 3.2,
    isEnrolled: false,
    courses: ["Network Security", "Ethical Hacking"]
  },
  {
    id: 109,
    name: "Isabella Wilson",
    age: 22,
    major: "Digital Marketing",
    gpa: 3.5,
    isEnrolled: true,
    courses: ["SEO Strategies", "Content Creation", "E-commerce"]
  },
  {
    id: 110,
    name: "Lucas Anderson",
    age: 19,
    major: "Data Science",
    gpa: 4.0,
    isEnrolled: true,
    courses: ["Big Data Analytics", "Probability", "R Programming"]
  }
];



const dataHandler = async(d)=>{

    return new Promise((resolve,reject)=>{
        setTimeout(()=>resolve(d),5000)
    })

    .then((data)=>{
        const newData = data.filter((c)=>c.age>=20)
        console.log("The students who are oolder than 20",newData)
    })

}
dataHandler(studentDataset)