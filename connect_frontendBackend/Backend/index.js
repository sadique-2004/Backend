import express from "express";

const app = express();
const port = process.env.PORT || 8080;

app.get("/", (req, res) => {
  res.send("<h1> Welcome to the backend with sadique </h1>");
});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "Programmer's Diet",
      content:
        "Why do programmers prefer dark mode? Because light attracts bugs!",
    },
    {
      id: 2,
      title: "Math Problem",
      content:
        "Why was the equal sign so humble? Because it realized it wasn’t < or > anyone.",
    },
    {
      id: 3,
      title: "AI Assistant",
      content:
        "I told my AI to tell me a joke… it said, 'You still think I’m free software.'",
    },
    {
      id: 4,
      title: "Lazy Student",
      content:
        "Teacher: 'Why are you late?' Student: 'Because of the sign.' Teacher: 'What sign?' Student: 'The one that says, SCHOOL AHEAD – GO SLOW.'",
    },
    {
      id: 5,
      title: "Database Humor",
      content:
        "Why did the SQL query go to the gym? To get a better SELECT body.",
    },
  ];

  res.send(jokes);
});

app.listen(port, () => {
  console.log(`App is listining on port ${port}`);
});
