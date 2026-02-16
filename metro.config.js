const { getDefaultConfig } = require('expo/metro-config');

/**
 * @see https://docs.expo.io/guides/customizing-metro
 * @type {import('expo/metro-config').MetroConfig}
 */
const config = getDefaultConfig(__dirname);

/** @type {import('expo/metro-config').MetroConfig['resolver']['resolveRequest']} */
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Force CJS version of `@sinclair/typebox` to avoid the `var Object` drama confusing Metro's injected `Object.assignProperties`
  if (moduleName === '@sinclair/typebox' || moduleName.startsWith('@sinclair/typebox/')) {
    return context.resolveRequest({ ...context, isESMImport: false }, moduleName, platform);
  }

  // Fall back to normal resolution
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
