// const hotels = [

//   // HYDERABAD
//   { id:1,name:"Grand Palace Hotel",location:"Hyderabad",price:3500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
//     rooms:[{type:"Standard",price:3500,totalRooms:8,capacity:2},{type:"Deluxe",price:5000,totalRooms:4,capacity:3}]
//   },
//   { id:2,name:"Pearl City Suites",location:"Hyderabad",price:2200,
//     image:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
//     rooms:[{type:"Single",price:2200,totalRooms:12,capacity:1},{type:"Double",price:3000,totalRooms:6,capacity:2}]
//   },
//   { id:3,name:"Deccan Heritage Inn",location:"Hyderabad",price:1500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
//     rooms:[{type:"Basic",price:1500,totalRooms:15,capacity:1},{type:"AC",price:2000,totalRooms:8,capacity:2}]
//   },
//   { id:4,name:"Hyderabad Elite Stay",location:"Hyderabad",price:4200,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
//     rooms:[{type:"Premium",price:4200,totalRooms:6,capacity:2}]
//   },

//   // GOA
//   { id:5,name:"Sea View Resort",location:"Goa",price:5000,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
//     rooms:[{type:"Standard",price:5000,totalRooms:10,capacity:2},{type:"Suite",price:7000,totalRooms:3,capacity:4}]
//   },
//   { id:6,name:"Goa Beach Villa",location:"Goa",price:9000,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
//     rooms:[{type:"Villa",price:9000,totalRooms:4,capacity:4}]
//   },
//   { id:7,name:"Sunshine Hostel",location:"Goa",price:800,
//     image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
//     rooms:[{type:"Dorm",price:800,totalRooms:20,capacity:1}]
//   },
//   { id:8,name:"Palm Grove Retreat",location:"Goa",price:9500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1501117716987-c8c394bb29df?w=800&q=80",
//     rooms:[{type:"Cottage",price:9500,totalRooms:4,capacity:2}]
//   },

//   // JAIPUR
//   { id:9,name:"Royal Heritage Palace",location:"Jaipur",price:8500,coupleFriendly:true,
//     image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=800",
//     rooms:[{type:"Heritage",price:8500,totalRooms:6,capacity:2}]
//   },
//   { id:10,name:"Pink City Hotel",location:"Jaipur",price:3200,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
//     rooms:[{type:"Standard",price:3200,totalRooms:10,capacity:2}]
//   },
//   { id:11,name:"Desert Rose Inn",location:"Jaipur",price:1800,
//     image:"https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=800&q=80",
//     rooms:[{type:"Budget",price:1800,totalRooms:14,capacity:2}]
//   },

//   // MANALI
//   { id:12,name:"Himalayan Retreat",location:"Manali",price:2800,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1517840901100-8179e982acb7?w=800&q=80",
//     rooms:[{type:"Standard",price:2800,totalRooms:8,capacity:2}]
//   },
//   { id:13,name:"Snow Peak Chalet",location:"Manali",price:6500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
//     rooms:[{type:"Cabin",price:6500,totalRooms:3,capacity:2}]
//   },
//   { id:14,name:"Pine Valley Resort",location:"Manali",price:1500,
//     image:"https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?w=800&q=80",
//     rooms:[{type:"Backpacker",price:1500,totalRooms:15,capacity:1}]
//   },

//   // MUMBAI
//   { id:15,name:"Urban Oasis",location:"Mumbai",price:6000,
//     image:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
//     rooms:[{type:"Business",price:6000,totalRooms:20,capacity:1}]
//   },
//   { id:16,name:"Marine Drive Luxury",location:"Mumbai",price:12000,coupleFriendly:true,
//     image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800",
//     rooms:[{type:"Suite",price:12000,totalRooms:5,capacity:2}]
//   },
//   { id:17,name:"Bandra Hotel",location:"Mumbai",price:2500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
//     rooms:[{type:"Standard",price:2500,totalRooms:12,capacity:2}]
//   },

//   // KERALA
//   { id:18,name:"Backwaters Haven",location:"Kerala",price:4500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800",
//     rooms:[{type:"Cottage",price:4500,totalRooms:8,capacity:2}]
//   },
//   { id:19,name:"Munnar Resort",location:"Kerala",price:5500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1501117716987-c8c394bb29df?w=800&q=80",
//     rooms:[{type:"Valley",price:5500,totalRooms:10,capacity:2}]
//   },
//   { id:20,name:"Kochi Boutique",location:"Kerala",price:2800,
//     image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
//     rooms:[{type:"Classic",price:2800,totalRooms:12,capacity:2}]
//   },

//   // DELHI
//   { id:21,name:"Sunrise Inn",location:"Delhi",price:1200,
//     image:"https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?w=800&q=80",
//     rooms:[{type:"Basic",price:1200,totalRooms:30,capacity:1}]
//   },
//   { id:22,name:"Connaught Place Grand",location:"Delhi",price:7500,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1535827841776-24afc1e255ac?w=800&q=80",
//     rooms:[{type:"Deluxe",price:7500,totalRooms:8,capacity:2}]
//   },
//   { id:23,name:"Diplomat Hotel",location:"Delhi",price:15000,coupleFriendly:true,
//     image:"https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
//     rooms:[{type:"Suite",price:15000,totalRooms:4,capacity:2}]
//   },

//   // EXTRA
//   { id:24,name:"Bangalore Tech Stay",location:"Bangalore",price:4000,
//     image:"https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80",
//     rooms:[{type:"Business",price:4000,totalRooms:10,capacity:2}]
//   },
//   { id:25,name:"Chennai Comfort Inn",location:"Chennai",price:2800,
//     image:"https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
//     rooms:[{type:"Standard",price:2800,totalRooms:12,capacity:2}]
//   }

// ];

const hotels = [

  // HYDERABAD
  { id:1,name:"Grand Palace Hotel",location:"Hyderabad",lat:17.3850,lng:78.4867,price:3500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    rooms:[{type:"Standard",price:3500,totalRooms:8,capacity:2},{type:"Deluxe",price:5000,totalRooms:4,capacity:3}]
  },
  { id:2,name:"Pearl City Suites",location:"Hyderabad",lat:17.3850,lng:78.4867,price:2200,
    image:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    rooms:[{type:"Single",price:2200,totalRooms:12,capacity:1},{type:"Double",price:3000,totalRooms:6,capacity:2}]
  },
  { id:3,name:"Deccan Heritage Inn",location:"Hyderabad",lat:17.3850,lng:78.4867,price:1500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    rooms:[{type:"Basic",price:1500,totalRooms:15,capacity:1},{type:"AC",price:2000,totalRooms:8,capacity:2}]
  },
  { id:4,name:"Hyderabad Elite Stay",location:"Hyderabad",lat:17.3850,lng:78.4867,price:4200,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    rooms:[{type:"Premium",price:4200,totalRooms:6,capacity:2}]
  },

  // GOA
  { id:5,name:"Sea View Resort",location:"Goa",lat:15.2993,lng:74.1240,price:5000,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    rooms:[{type:"Standard",price:5000,totalRooms:10,capacity:2},{type:"Suite",price:7000,totalRooms:3,capacity:4}]
  },
  { id:6,name:"Goa Beach Villa",location:"Goa",lat:15.2993,lng:74.1240,price:9000,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80",
    rooms:[{type:"Villa",price:9000,totalRooms:4,capacity:4}]
  },
  { id:7,name:"Sunshine Hostel",location:"Goa",lat:15.2993,lng:74.1240,price:800,
    image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
    rooms:[{type:"Dorm",price:800,totalRooms:20,capacity:1}]
  },
  { id:8,name:"Palm Grove Retreat",location:"Goa",lat:15.2993,lng:74.1240,price:9500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1501117716987-c8c394bb29df?w=800&q=80",
    rooms:[{type:"Cottage",price:9500,totalRooms:4,capacity:2}]
  },

  // JAIPUR
  { id:9,name:"Royal Heritage Palace",location:"Jaipur",lat:26.9124,lng:75.7873,price:8500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=800",
    rooms:[{type:"Heritage",price:8500,totalRooms:6,capacity:2}]
  },
  { id:10,name:"Pink City Hotel",location:"Jaipur",lat:26.9124,lng:75.7873,price:3200,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80",
    rooms:[{type:"Standard",price:3200,totalRooms:10,capacity:2}]
  },
  { id:11,name:"Desert Rose Inn",location:"Jaipur",lat:26.9124,lng:75.7873,price:1800,
    image:"https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=800&q=80",
    rooms:[{type:"Budget",price:1800,totalRooms:14,capacity:2}]
  },

  // MANALI
  { id:12,name:"Himalayan Retreat",location:"Manali",lat:32.2396,lng:77.1887,price:2800,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1517840901100-8179e982acb7?w=800&q=80",
    rooms:[{type:"Standard",price:2800,totalRooms:8,capacity:2}]
  },
  { id:13,name:"Snow Peak Chalet",location:"Manali",lat:32.2396,lng:77.1887,price:6500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80",
    rooms:[{type:"Cabin",price:6500,totalRooms:3,capacity:2}]
  },
  { id:14,name:"Pine Valley Resort",location:"Manali",lat:32.2396,lng:77.1887,price:1500,
    image:"https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?w=800&q=80",
    rooms:[{type:"Backpacker",price:1500,totalRooms:15,capacity:1}]
  },

  // MUMBAI
  { id:15,name:"Urban Oasis",location:"Mumbai",lat:19.0760,lng:72.8777,price:6000,
    image:"https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
    rooms:[{type:"Business",price:6000,totalRooms:20,capacity:1}]
  },
  { id:16,name:"Marine Drive Luxury",location:"Mumbai",lat:19.0760,lng:72.8777,price:12000,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800",
    rooms:[{type:"Suite",price:12000,totalRooms:5,capacity:2}]
  },
  { id:17,name:"Bandra Hotel",location:"Mumbai",lat:19.0760,lng:72.8777,price:2500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
    rooms:[{type:"Standard",price:2500,totalRooms:12,capacity:2}]
  },

  // KERALA
  { id:18,name:"Backwaters Haven",location:"Kerala",lat:10.8505,lng:76.2711,price:4500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800",
    rooms:[{type:"Cottage",price:4500,totalRooms:8,capacity:2}]
  },
  { id:19,name:"Munnar Resort",location:"Kerala",lat:10.8505,lng:76.2711,price:5500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1501117716987-c8c394bb29df?w=800&q=80",
    rooms:[{type:"Valley",price:5500,totalRooms:10,capacity:2}]
  },
  { id:20,name:"Kochi Boutique",location:"Kerala",lat:9.9312,lng:76.2673,price:2800,
    image:"https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800",
    rooms:[{type:"Classic",price:2800,totalRooms:12,capacity:2}]
  },

  // DELHI
  { id:21,name:"Sunrise Inn",location:"Delhi",lat:28.6139,lng:77.2090,price:1200,
    image:"https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?w=800&q=80",
    rooms:[{type:"Basic",price:1200,totalRooms:30,capacity:1}]
  },
  { id:22,name:"Connaught Place Grand",location:"Delhi",lat:28.6139,lng:77.2090,price:7500,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1535827841776-24afc1e255ac?w=800&q=80",
    rooms:[{type:"Deluxe",price:7500,totalRooms:8,capacity:2}]
  },
  { id:23,name:"Diplomat Hotel",location:"Delhi",lat:28.6139,lng:77.2090,price:15000,coupleFriendly:true,
    image:"https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
    rooms:[{type:"Suite",price:15000,totalRooms:4,capacity:2}]
  },

  // EXTRA
  { id:24,name:"Bangalore Tech Stay",location:"Bangalore",lat:12.9716,lng:77.5946,price:4000,
    image:"https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=80",
    rooms:[{type:"Business",price:4000,totalRooms:10,capacity:2}]
  },
  { id:25,name:"Chennai Comfort Inn",location:"Chennai",lat:13.0827,lng:80.2707,price:2800,
    image:"https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800&q=80",
    rooms:[{type:"Standard",price:2800,totalRooms:12,capacity:2}]
  }

];

