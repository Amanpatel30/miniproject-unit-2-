import express from 'express'
import signup from './routes/signup.route.js'
import login from './routes/login.route.js'
const app = express();


app.use(express.json())
app.use(signup);
app.use(login);

export default app;