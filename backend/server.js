import express from 'express';
const app = express();

app.use(express.static('dist'));

// app.get('/', (req, res) => {
//   res.send('Server is ready !');
// });

//get a list of 5 jokes
app.get('/api/jokes', (req, res) => {
  const jokes = [//make it json format
    { id: 1, title: "Why don't scientists trust atoms?", content: "Because they make up everything!" },
    { id: 2, title: "Why did the scarecrow win an award?", content: "Because he was outstanding in his field!" },
    { id: 3, title: "Why don't skeletons fight each other?", content: "They don't have the guts!" },
    { id: 4, title: "What do you call a fake noodle?", content: "An impasta!" },
    { id: 5, title: "How does a penguin build its house?", content: "Igloos!" }
  ];
  
  res.send(jokes);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server at http://localhost:${port}`);
});