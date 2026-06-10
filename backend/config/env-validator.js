/**
 * Environment Variables Validator
 * Validates required environment variables on startup
 */

const requiredEnvVars = [
  'NODE_ENV',
  'PORT',
  'DB_HOST',
  'DB_PORT',
  'DB_NAME',
  'DB_USER',
  'JWT_SECRET',
  'JWT_EXPIRES_IN'
];

const optionalEnvVars = [
  'CORS_ORIGIN',
  'MAX_FILE_SIZE',
  'UPLOAD_PATH',
  'DB_PASSWORD' // Optional: can be empty for local MySQL
];

function validateEnv() {
  const missing = [];
  const warnings = [];

  // Check required variables
  requiredEnvVars.forEach(varName => {
    if (process.env[varName] === undefined) {
      missing.push(varName);
    }
  });

  // Check optional variables
  optionalEnvVars.forEach(varName => {
    if (process.env[varName] === undefined) {
      warnings.push(varName);
    }
  });

  // Validate specific values
  if (process.env.NODE_ENV && !['development', 'production', 'test'].includes(process.env.NODE_ENV)) {
    console.warn(`⚠️  Warning: NODE_ENV should be 'development', 'production', or 'test'. Current: ${process.env.NODE_ENV}`);
  }

  if (process.env.JWT_SECRET && process.env.JWT_SECRET.length < 32) {
    console.warn('⚠️  Warning: JWT_SECRET should be at least 32 characters long for security');
  }

  // Check DB_PASSWORD in production
  if (process.env.NODE_ENV === 'production') {
    if (!process.env.DB_PASSWORD || process.env.DB_PASSWORD === '' || process.env.DB_PASSWORD === 'postgres' || process.env.DB_PASSWORD === 'mysql123') {
      console.warn('⚠️  Warning: Using empty or default database password in production is not secure!');
    }

    if (process.env.JWT_SECRET === 'your_super_secret_jwt_key_change_this_in_production' || 
        process.env.JWT_SECRET === 'mybarber_secret_key_change_in_production_2026') {
      console.error('❌ Error: Change JWT_SECRET in production!');
      missing.push('JWT_SECRET (must be changed from default)');
    }
  }

  // Warn about empty DB_PASSWORD in development
  if (process.env.NODE_ENV === 'development' && process.env.DB_PASSWORD === '') {
    console.log('ℹ️  Info: DB_PASSWORD is empty (OK for local MySQL without password)');
  }

  // Report results
  if (missing.length > 0) {
    console.error('\n❌ Missing required environment variables:');
    missing.forEach(varName => {
      console.error(`   - ${varName}`);
    });
    console.error('\nPlease set these variables in your .env file\n');
    return false;
  }

  if (warnings.length > 0) {
    console.warn('\n⚠️  Optional environment variables not set:');
    warnings.forEach(varName => {
      console.warn(`   - ${varName}`);
    });
    console.warn('Using default values\n');
  }

  console.log('✅ Environment variables validated successfully\n');
  return true;
}

function printEnvInfo() {
  console.log('📋 Environment Configuration:');
  console.log(`   NODE_ENV: ${process.env.NODE_ENV}`);
  console.log(`   PORT: ${process.env.PORT}`);
  console.log(`   DB_HOST: ${process.env.DB_HOST}`);
  console.log(`   DB_PORT: ${process.env.DB_PORT}`);
  console.log(`   DB_NAME: ${process.env.DB_NAME}`);
  console.log(`   CORS_ORIGIN: ${process.env.CORS_ORIGIN || '*'}`);
  console.log('');
}

module.exports = {
  validateEnv,
  printEnvInfo
};
