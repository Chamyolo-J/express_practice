import express from 'express';
import 'dotenv/config';

const app = express(); // app initialize express

const PORT = process.env.PORT; // set up port for server

 
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Hello, World!' });
});

app.get('/api/data', (req, res) => {

  app.set('json spaces', 2); // set up json spaces for better formatting

  app.set('json replacer', (key, value) => {
    if (typeof value === 'string') {
      return value.toUpperCase(); // convert all string values to uppercase
    }
    return value; // return other values unchanged
  });

 app.delete('/api/data', (req, res) => {
    res.status(204).send(); // send a 204 No Content response for delete requests
  });

  const data = {
    id: 1,
    name: 'Sample Data',
    description: 'This is a sample data object.',
  };
  res.status(200).json(data);
});

app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'Alice Lenshina', displayName: 'Alice' },
    { id: 2, name: 'Bob The Builder', displayName: 'Bob' },
    { id: 3, name: 'Charlie Chaplin', displayName: 'Charlie' }
  ];
  res.status(200).json(users);
});

app.get('/api/products', (req, res) => {
  const products = [
    { id: 1, name: 'Product A', price: 19.99 },
    { id: 2, name: 'Product B', price: 29.99 },
    { id: 3, name: 'Product C', price: 39.99 }
  ];
  app.notify('New products endpoint accessed'); // set up notification for when the products endpoint is accessed
  res.status(200).json(products);
});


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`); // set up loggin here
});

