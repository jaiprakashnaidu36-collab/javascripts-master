// const obj = {
//     name : "jai prakash",
//     weigth : 90 + "kgs" ,
// }

// // for (const [key,val] in obj) {
// //     console.log(obj[val])
// // }

// for (const key in obj) {
//        console.log(obj[key]);
// }

// async function fetchUser(){
//     await new Promise((resolve) => setTimeout(resolve, 300));
//     return {username: "jai"}
// }

// async function fetchUserPosts(){
//     await new Promise((resolve) => setTimeout(resolve, 300));
//     return [
//     { id: 1, title: "Hello World", author: username },
//     { id: 2, title: "Async/Await in JS", author: username },
//   ];
// }

// async function loadUserData(userId) {
//   try {
//     const user = await fetchUser(userId);
//     console.log("User:", user);

//     const posts = await fetchUserPosts(user.username);
//     console.log("Posts:", posts);

//     return posts;
//   } catch (error) {
//     console.error("Error loading user data:", error);
//   } finally {
//     console.log("Done loading.");
//   }
// }

// // loadUserData(101);


// const arr = [
//   {
//     jai : "jai",
//     rollno : 12
//   },
//   {
//     jai : "name",
//     rollno : 10
//   }
// ]


// console.log(arr)

// let data_ = {}
// // Example: Current temperature and wind speed for Bengaluru
// fetch("https://api.open-meteo.com/v1/forecast?latitude=12.97&longitude=77.59&current=temperature_2m,wind_speed_10m")
//   .then(res => res.json())
//   .then(data => {
//     data_ = {...data};
//     console.log(data_);
//   })
//   console.log(data_);
  

  // console.log(data.current)


async function getWeather(city) {
  const res = await fetch(`https://wttr.in/${city}?format=j1`);
  const data = await res.json();
  
  const current = data.current_condition[0];
  console.log(`${city}: ${current.temp_C}°C, ${current.weatherDesc[0].value}`);
  let data_ = document.querySelector('.result')
  data_.textContent = current.temp_C
}

 

getWeather("Bengaluru");