import {buildComponent,exportComponent} from '../../runtime/core.mjs';
export const componentId="12-worktrees";
export const build=spec=>buildComponent({...spec,component:componentId});
export const exportTo=(out,spec={},options={})=>exportComponent(out,{...spec,component:componentId},options);
export default build;
