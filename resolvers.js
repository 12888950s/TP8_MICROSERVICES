const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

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

const resolvers = {
  Query: {
    movie: (_, { id }) => {
      return new Promise((resolve, reject) => {
        movieClient.getMovie({ movie_id: id }, (err, response) => {
          if (err) reject(err);
          else resolve(response.movie);
        });
      });
    },

    movies: (_, { query }) => {
      return new Promise((resolve, reject) => {
        movieClient.searchMovies({ query: query || '' }, (err, response) => {
          if (err) reject(err);
          else resolve(response.movies);
        });
      });
    },

    tvShow: (_, { id }) => {
      return new Promise((resolve, reject) => {
        tvShowClient.getTvshow({ tv_show_id: id }, (err, response) => {
          if (err) reject(err);
          else resolve(response.tv_show);
        });
      });
    },

    tvShows: (_, { query }) => {
      return new Promise((resolve, reject) => {
        tvShowClient.searchTvshows({ query: query || '' }, (err, response) => {
          if (err) reject(err);
          else resolve(response.tv_shows);
        });
      });
    }
  },

  Mutation: {
    createMovie: (_, { title, description }) => {
      return new Promise((resolve, reject) => {
        movieClient.createMovie({ title, description }, (err, response) => {
          if (err) reject(err);
          else resolve(response.movie);
        });
      });
    },

    updateMovie: (_, { id, title, description }) => {
      return new Promise((resolve, reject) => {
        movieClient.updateMovie({ id, title, description }, (err, response) => {
          if (err) reject(err);
          else resolve(response.movie);
        });
      });
    },

    deleteMovie: (_, { id }) => {
      return new Promise((resolve, reject) => {
        movieClient.deleteMovie({ id }, (err, response) => {
          if (err) reject(err);
          else resolve(response.success);
        });
      });
    },

    createTVShow: (_, { title, description }) => {
      return new Promise((resolve, reject) => {
        tvShowClient.createTvshow({ title, description }, (err, response) => {
          if (err) reject(err);
          else resolve(response.tv_show);
        });
      });
    },

    updateTVShow: (_, { id, title, description }) => {
      return new Promise((resolve, reject) => {
        tvShowClient.updateTvshow({ id, title, description }, (err, response) => {
          if (err) reject(err);
          else resolve(response.tv_show);
        });
      });
    },

    deleteTVShow: (_, { id }) => {
      return new Promise((resolve, reject) => {
        tvShowClient.deleteTvshow({ id }, (err, response) => {
          if (err) reject(err);
          else resolve(response.success);
        });
      });
    }
  }
};

module.exports = resolvers;