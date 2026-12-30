// Builds the 3D homepage into one plain script, so the site still opens from disk without a server.
export default {
  input: 'src/home-3d.js',
  moduleTypes: { '.jpg': 'dataurl' },
  output: { file: 'scripts/home-3d.js', format: 'iife', minify: true }
};
