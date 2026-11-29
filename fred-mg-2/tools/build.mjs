// 默认使用可复用风格入口；历史逐帧工程只允许显式追溯。
if(process.argv.includes('--legacy-preview'))await import('./build-legacy.mjs');else await import('./build-style.mjs');
