const express = require('express');
const path = require('path')
const dotenv = require('dotenv');
dotenv.config({path: 'C://Users//Srinjan//Desktop//Web Development//Projects//Attendence Calculator//config.env'})
const app = express();
const subjectRoutes = require('./Routes/subjectRoutes');
const userRoutes = require('./Routes/userRoutes');
const viewRoutes = require('./Routes/viewRoutes')
const mongoose = require('mongoose')
const cookieParser = require('cookie-parser');

app.use(express.static(path.join(__dirname, "public")));
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'))

app.use(express.json());
app.use(cookieParser());

const DB = 'mongodb://localhost:27017/Attendence';
// const DB = 'mongodb+srv://srinjan:srinjan@2005@cluster0.svudd.mongodb.net/attendence?appName=Cluster0'
    
mongoose.connect(DB, {
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: true
}).then(con => {
    console.log("DB Connection Succesfull");
})
+
// app.use('/', (req, res, next)=> {
    
// })

app.use('/', viewRoutes);
app.use('/api/subjects', subjectRoutes);
app.use('/api/user', userRoutes);

app.listen('5000', () => {
    console.log('Server running')
    console.log(process.env.NODE_ENV)
});