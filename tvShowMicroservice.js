const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const tvShowProtoPath = 'tvShow.proto';

const tvShowProtoDefinition = protoLoader.loadSync(tvShowProtoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const tvShowProto = grpc.loadPackageDefinition(tvShowProtoDefinition).tvShow;

let tvShows = [
  {
    id: '1',
    title: 'Breaking Bad',
    description: 'Une série dramatique sur un professeur de chimie.'
  },
  {
    id: '2',
    title: 'Dark',
    description: 'Une série de science-fiction autour du voyage dans le temps.'
  }
];

const tvShowService = {
  getTvshow: (call, callback) => {
    const tv_show = tvShows.find((s) => s.id === call.request.tv_show_id);

    if (!tv_show) {
      return callback(null, { tv_show: null });
    }

    callback(null, { tv_show });
  },

  searchTvshows: (call, callback) => {
    const query = call.request.query || '';

    const result = tvShows.filter((show) =>
      show.title.toLowerCase().includes(query.toLowerCase())
    );

    callback(null, {
      tv_shows: query ? result : tvShows
    });
  },

  createTvshow: (call, callback) => {
    const newTVShow = {
      id: String(tvShows.length + 1),
      title: call.request.title,
      description: call.request.description
    };

    tvShows.push(newTVShow);

    callback(null, { tv_show: newTVShow });
  },

  updateTvshow: (call, callback) => {
    const tv_show = tvShows.find((s) => s.id === call.request.id);

    if (!tv_show) {
      return callback(null, { tv_show: null });
    }

    tv_show.title = call.request.title;
    tv_show.description = call.request.description;

    callback(null, { tv_show });
  },

  deleteTvshow: (call, callback) => {
    const initialLength = tvShows.length;

    tvShows = tvShows.filter((s) => s.id !== call.request.id);

    callback(null, {
      success: tvShows.length < initialLength
    });
  }
};

const server = new grpc.Server();

server.addService(tvShowProto.TVShowService.service, tvShowService);

const port = 50052;

server.bindAsync(
  `0.0.0.0:${port}`,
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error('Erreur serveur TVShowService :', err);
      return;
    }

    console.log(`Microservice TV Shows démarré sur le port ${port}`);
  }
);