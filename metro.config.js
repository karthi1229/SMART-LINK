const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Disable source maps for web to avoid potential issues
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;

