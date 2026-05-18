const express = require('express');
const app = express();
const port = 8080;
const path = require('path');
const { v4: uuidv4 } = require("uuid");
const methodOverride = require('method-override');


app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

let posts=[
{
    id:uuidv4(),
    username:"satyam saurav",
    content:"i love coding"
},
{
    id:uuidv4(),
    username:"anshu raj",
    content:"there is no fun without code"
},
{
    id:uuidv4(),
    username:"aman kumar",
    content:"work hard in silence"
},


];


app.get('/posts', (req, res) => {
  res.render('index.ejs', { posts: posts });
});

app.get('/posts/new', (req, res) => {
  res.render('new.ejs');
});
app.post('/posts', (req, res) => {
    let { username, content } = req.body;

    let id = uuidv4();

    posts.push({
        id,
        username,
        content
    });

    res.redirect('/posts');
});
    

app.get('/posts/:id', (req, res) => {
    let {id}=req.params;
    let post=posts.find((p)=>p.id===id);
    console.log(post);
    res.render('show.ejs',{post:post});
});

app.patch('/posts/:id', (req, res) => {
    let { id } = req.params;

    let newContent = req.body.content;

    let post = posts.find((p) => p.id === id);

    post.content = newContent;

    console.log(post);

    res.redirect('/posts');
});
app.get('/posts/:id/edit', (req, res) => {
    let {id}=req.params;
   
    let post=posts.find((p)=>p.id===id);
    
    res.render('edit.ejs',{post:post});
});

app.delete('/posts/:id', (req, res) => {
    let {id}=req.params;
    posts=posts.filter((p)=>p.id!==id);
    res.redirect('/posts');
});


app.listen(port, () => {
  console.log(`listening to port:8080`);;
});