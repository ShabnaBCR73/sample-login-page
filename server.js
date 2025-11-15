const express = require('express');
const session = require('express-session');// it's a module for storing the login info
const bodyParser = require('body-parser');//it's a  module for reads the form data sents from the login form
const path = require('path');//it helps work with file paths

const app = express();

// Middleware setup
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));//it controls how th files in the public folder loads in the browser
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Session configuration
app.use(session({
    secret: 'secret-key',          // Change this to a random string
    resave: false,
    saveUninitialized: true,
}));

// Predefined username & password
const USER = { username: 'admin', password: '12345' };

// ===== ROUTES =====

// Login page (GET)
app.get('/', (req, res) => {
    if (req.session.loggedIn) {
        return res.redirect('/home');
    }
    res.render('login', { error: null });
});

// Login form submission (POST)
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (username === USER.username && password === USER.password) {
        req.session.loggedIn = true;
        req.session.username = username;
        return res.redirect('/home');
    } else {
        res.render('login', { error: 'Incorrect username or password!' });
    }
});

// Home page (protected route)
app.get('/home', (req, res) => {
    if (req.session.loggedIn) {
        res.render('home', { username: req.session.username });
    } else {
        res.redirect('/');
    }
});

// Sign out
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).send('Error signing out');
        }
        res.redirect('/');
    });
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
