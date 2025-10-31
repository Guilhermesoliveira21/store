import express from 'express';
import { appRouter } from './routes';

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(appRouter);

app.listen(PORT, () => {
    console.log(`🔥 Servidor rodando: http://localhost:${PORT}`);
});
