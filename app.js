import express from 'express';
import portsRouter from "./routes/ports.routes.js";
import { errorHandler } from './utils/apierror.js';
const app = express();
const port = 3000;

app.get('/', (_req, res) => {
    res.json({message : "Ports API running"});
});
app.use("/ports", portsRouter);

// app.listen(port, () => {
//     console.log(`Ports API running on http://localhost:${port}`);
// });

app.use((_req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${requestAnimationFrame.method} ${req.url}`);
    next();
});

app.use((_req, res) => {
    res.status(404).json({success : false, error : "Route not found"});
});

app.use(express.json());

app.listen(port, () => {
    console.log(`Ports API running on http://localhost:${port}`);
});