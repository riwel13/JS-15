const users = [

  {

    id: '701b29c3-b35d-4cf1-a5f6-8b12b29a5081',

    name: 'Moore Hensley',

    email: 'moorehensley@indexia.com',

    eyeColor: 'blue',

    friends: ['Sharron Pace'],

    isActive: false,

    balance: 2811,

    skills: ['ipsum', 'lorem'],

    gender: 'male',

    age: 37,

  },

  {

    id: '7a3cbd18-57a1-4534-8e12-1caad921bda1',

    name: 'Sharlene Bush',

    email: 'sharlenebush@tubesys.com',

    eyeColor: 'blue',

    friends: ['Briana Decker', 'Sharron Pace'],

    isActive: true,

    balance: 3821,

    skills: ['tempor', 'mollit', 'commodo', 'veniam', 'laborum'],

    gender: 'female',

    age: 34,

  },

  {

    id: '88beb2f3-e4c2-49f3-a0a0-ecf957a95af3',

    name: 'Ross Vazquez',

    email: 'rossvazquez@xinware.com',

    eyeColor: 'green',

    friends: ['Marilyn Mcintosh', 'Padilla Garrison', 'Naomi Buckner'],

    isActive: false,

    balance: 3793,

    skills: ['nulla', 'anim', 'proident', 'ipsum', 'elit'],

    gender: 'male',

    age: 24,

  },

  {

    id: '249b6175-5c30-44c6-b154-f120923736f5',

    name: 'Elma Head',

    email: 'elmahead@omatom.com',

    eyeColor: 'green',

    friends: ['Goldie Gentry', 'Aisha Tran'],

    isActive: true,

    balance: 2278,

    skills: ['adipisicing', 'irure', 'velit'],

    gender: 'female',

    age: 21,

  },

  {

    id: '334f8cb3-eb04-45e6-abf4-4935dd439b70',

    name: 'Carey Barr',

    email: 'careybarr@nurali.com',

    eyeColor: 'blue',

    friends: ['Jordan Sampson', 'Eddie Strong'],

    isActive: true,

    balance: 3951,

    skills: ['ex', 'culpa', 'nostrud'],

    gender: 'male',

    age: 27,

  },

  {

    id: '150b00fb-dd82-427d-9faf-2879ea87c695',

    name: 'Blackburn Dotson',

    email: 'blackburndotson@furnigeer.com',

    eyeColor: 'brown',

    friends: ['Jacklyn Lucas', 'Linda Chapman'],

    isActive: false,

    balance: 1498,

    skills: ['non', 'amet', 'ipsum'],

    gender: 'male',

    age: 38,

  },

  {

    id: 'e1bf46ab-7168-491e-925e-f01e21394812',

    name: 'Sheree Anthony',

    email: 'shereeanthony@kog.com',

    eyeColor: 'brown',

    friends: ['Goldie Gentry', 'Briana Decker'],

    isActive: true,

    balance: 2764,

    skills: ['lorem', 'veniam', 'culpa'],

    gender: 'female',

    age: 39,

  },

];


const calculateTotalBalance = users.reduce((acc, user) => acc + user.balance, 0)
  // твій код


console.log(calculateTotalBalance); // 20916





///



const getUsersWithFriend = (users, friendName) => 
  {
    return users.reduce((acc, user) => {
    if(user.friends.includes(friendName) ) {
      acc.push(user.name), 0
      
    }
    return acc
  }, [])
}

const getUsersWithFriend2 = (users, friendName) => users.filter(user => user.friends.includes(friendName)).map(user => user.name)



console.log(getUsersWithFriend(users, 'Briana Decker')); // [ 'Sharlene Bush', 'Sheree Anthony' ]
console.log(getUsersWithFriend(users, 'Goldie Gentry')); // [ 'Elma Head', 'Sheree Anthony' ]

console.log(getUsersWithFriend2(users, 'Briana Decker')); // [ 'Sharlene Bush', 'Sheree Anthony' ]
console.log(getUsersWithFriend2(users, 'Goldie Gentry')); // [ 'Elma Head', 'Sheree Anthony' ]



///

const getNamesSortedByFriendsCount = (users) => users.sort((a, b) => a.friends.lenght - b.friends.lenght).map((user) => user.name)

console.log(getNamesSortedByFriendsCount(users));
// [ 'Moore Hensley', 'Sharlene Bush', 'Elma Head', 'Carey Barr', 'Blackburn Dotson', 'Sheree Anthony', 'Ross Vazquez' ]

///

const getSortedUniqueSkills = users => users.flatMap((user) => user.skills).sort().filter((skill, index, array) => skill !== array[index - 1])


console.log(getSortedUniqueSkills(users));
// [ 'adipisicing', 'amet', 'anim', 'commodo', 'culpa', 'elit', 'ex', 'ipsum', 'irure', 'laborum', 'lorem', 'mollit', 'non', 'nostrud', 'nulla', 'proident', 'tempor', 'velit', 'veniam' ]






















// const games = [
//   {
//     title: "The Witcher 3: Wild Hunt",
//     genre: "RPG",
//     rating: 9.8,
//     developer: "CD Projekt Red",
//     year: 2015,
//     platforms: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
//     price: 40,
//   },
//   {
//     title: "Cyberpunk 2077",
//     genre: "Action RPG",
//     rating: 8.6,
//     developer: "CD Projekt Red",
//     year: 2020,
//     platforms: ["PC", "PlayStation", "Xbox"],
//     price: 50,
//   },
//   {
//     title: "Minecraft",
//     genre: "Sandbox",
//     rating: 9.5,
//     developer: "Mojang Studios",
//     year: 2011,
//     platforms: ["PC", "Mobile", "PlayStation", "Xbox", "Nintendo Switch"],
//     price: 30,
//   },
//   {
//     title: "God of War: Ragnarök",
//     genre: "Action Adventure",
//     rating: 9.7,
//     developer: "Santa Monica Studio",
//     year: 2022,
//     platforms: ["PlayStation 5", "PlayStation 4"],
//     price: 70,
//   },
//   {
//     title: "Red Dead Redemption 2",
//     genre: "Action Adventure",
//     rating: 9.9,
//     developer: "Rockstar Games",
//     year: 2018,
//     platforms: ["PC", "PlayStation", "Xbox"],
//     price: 60,
//   },
//   {
//     title: "Fortnite",
//     genre: "Battle Royale",
//     rating: 8.2,
//     developer: "Epic Games",
//     year: 2017,
//     platforms: ["PC", "Mobile", "PlayStation", "Xbox", "Nintendo Switch"],
//     price: 0, // free to play
//   },
//   {
//     title: "Elden Ring",
//     genre: "Action RPG",
//     rating: 9.6,
//     developer: "FromSoftware",
//     year: 2022,
//     platforms: ["PC", "PlayStation", "Xbox"],
//     price: 60,
//   },
//   {
//     title: "GTA V",
//     genre: "Open World",
//     rating: 9.4,
//     developer: "Rockstar North",
//     year: 2013,
//     platforms: ["PC", "PlayStation", "Xbox"],
//     price: 35,
//   },
//   {
//     title: "Among Us",
//     genre: "Party / Social Deduction",
//     rating: 8.0,
//     developer: "Innersloth",
//     year: 2018,
//     platforms: ["PC", "Mobile", "Nintendo Switch", "PlayStation", "Xbox"],
//     price: 5,
//   },
//   {
//     title: "Hades",
//     genre: "Roguelike",
//     rating: 9.3,
//     developer: "Supergiant Games",
//     year: 2020,
//     platforms: ["PC", "PlayStation", "Xbox", "Nintendo Switch"],
//     price: 25,
//   },
// ];

// const filteredGames = games.filter((game) => game.rating > 9).sort((a, b) => a.year - b.year).map((game) => game.title);

// console.log(filteredGames);

// const players = [
//   { id: 'player-1', name: 'Mango', timePlayed: 310, points: 54, online: false },
//   { id: 'player-2', name: 'Poly', timePlayed: 470, points: 92, online: true },
//   { id: 'player-3', name: 'Kiwi', timePlayed: 230, points: 48, online: true },
//   { id: 'player-4', name: 'Ajax', timePlayed: 150, points: 71, online: false },
//   { id: 'player-5', name: 'Chelsy', timePlayed: 80, points: 48, online: true },
// ];

// const updatedPlayers = players.reduce((acc, player) => acc + player.timePlayed, 0)
// console.log(updatedPlayers);

// const sortPlayTime = players.sort((a, b) => a.timePlayed - b.timePlayed).map((player) => player.name)
// console.log(sortPlayTime);


// Зробити статистику всіх тегів. Назву тега потрібно зробити ключем, значення якого буде кількістьповторень тегів в масиві. Якщо властивість з ключем tag є, збільшуємо його значення на 1 якщо властивості немає с таким ключем що в tag, створити і записати 1

// const tweets = [
//   { id: '000', likes: 5, tags: ['js', 'nodejs'] },
//   { id: '001', likes: 2, tags: ['html', 'css'] },
//   { id: '002', likes: 17, tags: ['html', 'js', 'nodejs'] },
//   { id: '003', likes: 8, tags: ['css', 'react'] },
//   { id: '004', likes: 0, tags: ['js', 'nodejs', 'react'] },
// ];

// const countMetods = tweets.flatMap((item) => item.tags).reduce((acc, item) => {

// })

