import config from '../../birthday-content.json';

function resolveAsset(path) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  if (import.meta.env.MODE === 'streamlit') return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export default {
  ...config,
  musicPath: resolveAsset(config.musicPath),
  videoPath: resolveAsset(config.videoPath),
  photos: config.photos.map((photo) => ({
    ...photo,
    src: resolveAsset(photo.src),
  })),
};
