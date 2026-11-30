import express, { type Express, type Request, type Response } from 'express';
import {json} from 'body-parser'

const app: Express = express();

app.use(json());

// GET localhost:3000/
app.get('/', (req: Request, res: Response) => {
  // делаем что хотим

  res.send('Hello World!');
});

// GET localhost:3000/hse
app.get('/hello', (req, res) => {

  res.send('Helloooooooo')
})

// GET localhost:3000/hello/:name
app.get('/hello/:name', (req, res) => {
  const name = req.params.name

  res.send(`Hello, ${name}!`)
})

type SumQueryParams = {
  a?: string
  b?: string
}
// GET localhost:3000/sum?a=2&b=3
app.get('/sum', (req: Request<{},{},{},SumQueryParams>, res) => {
  console.log('GET /sum', req.query);
  const {a, b} = req.query;
  if (!a || !b) {
    return res.status(400).send('One of the params is missing!');
  }

  const aNum = Number(a);
  const bNum = Number(b);
  if (isNaN(aNum) || isNaN(bNum)) {
    return res.status(400).send('One of the params is not a number!');
  }

  res.send(`${aNum + bNum}`);
})

app.post('/sum', (req, res) => {
  console.log('POST /sum', req.body);
  const {a, b} = req.body;
  if (!a || !b) {
    return res.status(400).send('One of the params is missing!');
  }

  const aNum = Number(a);
  const bNum = Number(b);
  if (isNaN(aNum) || isNaN(bNum)) {
    return res.status(400).send('One of the params is not a number!');
  }

  res.send(`${aNum + bNum}`);
  return res.status(405).send('Method not allowed');
})

console.log('Server is running on port 3000');
app.listen(3000);
