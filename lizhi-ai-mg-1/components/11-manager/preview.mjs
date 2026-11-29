import {exportTo} from './index.mjs';
const output=process.argv[2];if(!output)throw Error('请提供单组件预览输出目录');console.log(await exportTo(output));
