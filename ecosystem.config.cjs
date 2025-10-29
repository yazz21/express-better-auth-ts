module.exports = {
  apps: [{
    name: 'express-better-auth-ts',
    script: 'dist/server.js',
    interpreter: 'node',
    instances: 1,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development',
      PORT: 8080
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 8080,
      watch: ['dist'],
      ignore_watch: ['node_modules', 'logs', 'temp'],
    },
    max_memory_restart: '512M',
    node_args: '--max-old-space-size=512',
    error_file: './logs/pm2-error.log',
    out_file: './logs/pm2-out.log',
    log_file: './logs/pm2-combined.log',
    time: true,
    autorestart: true,
    watch: false,
    max_restarts: 3,
    min_uptime: '10s'
  }]
};