import express from 'express'
import cors from 'cors'
import rotaLed from './routes/rotaLed.js'
import rotaBoia from './routes/rotaBoia.js'

const app = express()
app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.json('API no ar')
})

// Rota para leitura do status
app.get('/api/status', rotaLed.lerStatus)
app.post('/api/comando', rotaLed.enviarComando)

// Rota boia
app.get('/api/statusBoia', rotaBoia.lerStatus)

const port = 3000
app.listen(port, () => {
    console.log(`Servidor iniciado http://localhost:${port}`);
})