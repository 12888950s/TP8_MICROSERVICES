const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@as-integrations/express4');
const cors = require('cors');
const fs = require('fs');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const resolvers = require('./resolvers');
const typeDefs = fs.readFileSync('./schema.gql', 'utf8');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const movieProtoDefinition = protoLoader.loadSync('movie.proto', {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const tvShowProtoDefinition = protoLoader.loadSync('tvShow.proto', {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const movieProto = grpc.loadPackageDefinition(movieProtoDefinition).movie;
const tvShowProto = grpc.loadPackageDefinition(tvShowProtoDefinition).tvShow;

const movieClient = new movieProto.MovieService(
  'localhost:50051',
  grpc.credentials.createInsecure()
);

const tvShowClient = new tvShowProto.TVShowService(
  'localhost:50052',
  grpc.credentials.createInsecure()
);

async function startApolloServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

  app.use('/graphql', expressMiddleware(server));

  app.get('/', (req, res) => {
    res.json({
      message: 'API Gateway REST + GraphQL + gRPC',
      rest: {
        movies: '/movies',
        tvShows: '/tvshows'
      },
      graphql: '/graphql'
    });
  });

  app.get('/movies', (req, res) => {
    movieClient.searchMovies({ query: req.query.q || '' }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(response.movies);
    });
  });

  app.get('/movies/:id', (req, res) => {
    movieClient.getMovie({ movie_id: req.params.id }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(response.movie);
    });
  });

  app.post('/movies', (req, res) => {
    const { title, description } = req.body;

    movieClient.createMovie({ title, description }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json(response.movie);
    });
  });

  app.put('/movies/:id', (req, res) => {
    const { title, description } = req.body;

    movieClient.updateMovie(
      {
        id: req.params.id,
        title,
        description
      },
      (err, response) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        res.json(response.movie);
      }
    );
  });

  app.delete('/movies/:id', (req, res) => {
    movieClient.deleteMovie({ id: req.params.id }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        success: response.success
      });
    });
  });

  app.get('/tvshows', (req, res) => {
    tvShowClient.searchTvshows({ query: req.query.q || '' }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(response.tv_shows);
    });
  });

  app.get('/tvshows/:id', (req, res) => {
    tvShowClient.getTvshow({ tv_show_id: req.params.id }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json(response.tv_show);
    });
  });

  app.post('/tvshows', (req, res) => {
    const { title, description } = req.body;

    tvShowClient.createTvshow({ title, description }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.status(201).json(response.tv_show);
    });
  });

  app.put('/tvshows/:id', (req, res) => {
    const { title, description } = req.body;

    tvShowClient.updateTvshow(
      {
        id: req.params.id,
        title,
        description
      },
      (err, response) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        res.json(response.tv_show);
      }
    );
  });

  app.delete('/tvshows/:id', (req, res) => {
    tvShowClient.deleteTvshow({ id: req.params.id }, (err, response) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        success: response.success
      });
    });
  });

  app.listen(port, () => {
    console.log(`API Gateway démarrée sur http://localhost:${port}`);
    console.log(`GraphQL disponible sur http://localhost:${port}/graphql`);
  });
}

startApolloServer();