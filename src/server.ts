import express from 'express';
import {config} from 'dotenv';

config();

const app = express();

app.use(express.json());
const port = process.env.PORT || 3333;

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});

