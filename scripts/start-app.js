// 应用启动包装脚本
// 某些环境（如部分 Claude Code / CI 会话）会设置 ELECTRON_RUN_AS_NODE=1，
// 导致 Electron 以纯 Node 模式运行，require('electron') 返回路径字符串，
// 应用无法启动。这里显式清除该变量，保证应用以正常窗口模式启动。
const { spawn } = require('child_process')

delete process.env.ELECTRON_RUN_AS_NODE

const args = process.argv.slice(2)
const child = spawn('electron-vite', args, { stdio: 'inherit', shell: true })

child.on('exit', (code) => {
  process.exit(code ?? 0)
})

child.on('error', (err) => {
  console.error('Failed to start electron-vite:', err)
  process.exit(1)
})
