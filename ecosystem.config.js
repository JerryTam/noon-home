module.exports = {
    apps: [
      {
        name: 'next-app', // 应用名称
        script: 'node', // 使用 node 运行
        args: './node_modules/.bin/next start', // 运行 next start
        cwd: './', // 当前工作目录
        instances: 1, // 启动的实例数，单实例即可
        autorestart: true, // 自动重启
        watch: false, // 是否监控文件变化（生产环境建议关闭）
        max_memory_restart: '1G', // 最大内存限制，超出自动重启
        env: {
          NODE_ENV: 'production', // 生产环境变量
          PORT: 3000, // 指定端口（默认 3000，可根据需要修改）
        },
      },
    ],
  };