const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const movieProtoPath = 'movie.proto';

const movieProtoDefinition = protoLoader.loadSync(movieProtoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const movieProto = grpc.loadPackageDefinition(movieProtoDefinition).movie;

let movies = [
  {
    id: '1',
    title: 'Inception',
    description: 'Un film de science-fiction sur les rêves.'
  },
  {
    id: '2',
    title: 'Interstellar',
    description: 'Un film sur l’espace, le temps et la survie.'
  }
];

const movieService = {
  getMovie: (call, callback) => {
    const movie = movies.find((m) => m.id === call.request.movie_id);

    if (!movie) {
      return callback(null, { movie: null });
    }

    callback(null, { movie });
  },

  searchMovies: (call, callback) => {
    const query = call.request.query || '';

    const result = movies.filter((movie) =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );

    callback(null, {
      movies: query ? result : movies
    });
  },

  createMovie: (call, callback) => {
    const newMovie = {
      id: String(movies.length + 1),
      title: call.request.title,
      description: call.request.description
    };

    movies.push(newMovie);

    callback(null, { movie: newMovie });
  },

  updateMovie: (call, callback) => {
    const movie = movies.find((m) => m.id === call.request.id);

    if (!movie) {
      return callback(null, { movie: null });
    }

    movie.title = call.request.title;
    movie.description = call.request.description;

    callback(null, { movie });
  },

  deleteMovie: (call, callback) => {
    const initialLength = movies.length;

    movies = movies.filter((m) => m.id !== call.request.id);

    callback(null, {
      success: movies.length < initialLength
    });
  }
};

const server = new grpc.Server();

server.addService(movieProto.MovieService.service, movieService);

const port = 50051;

server.bindAsync(
  `0.0.0.0:${port}`,
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error('Erreur serveur MovieService :', err);
      return;
    }

    console.log(`Microservice Movies démarré sur le port ${port}`);
  }
);