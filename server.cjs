
const http = require("http");
const url = require("url");

const courses = [
  { id: 1, title: "HTML & CSS Basics", category: "Web", hours: 8, price: 0 },
  { id: 2, title: "React Fundamentals", category: "Web", hours: 12, price: 1500 },
  { id: 3, title: "C Programming", category: "Programming", hours: 10, price: 1000 },
  { id: 4, title: "JavaScript Basics", category: "Programming", hours: 9, price: 1200 },
  { id: 5, title: "Data Analysis", category: "Data", hours: 15, price: 2000 },
  { id: 6, title: "Python for Data", category: "Data", hours: 14, price: 1800 },
  { id: 7, title: "UI Design Basics", category: "Design", hours: 7, price: 900 }
];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (parsedUrl.pathname === "/courses") {
    const category = parsedUrl.query.category;

    const result =
      !category || category === "All"
        ? courses
        : courses.filter(course => course.category === category);

    res.writeHead(200);
    res.end(JSON.stringify(result));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Not found" }));
  }
});

server.listen(????, () => {
  console.log("Practice API running at http://localhost:3001");
});

