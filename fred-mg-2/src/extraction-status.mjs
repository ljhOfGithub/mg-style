// 构建状态只管旧实现能否作为合格提取交付，不用技术测试冒充视觉通过。
export function extractionBuildStatus(meta,legacyPreview=false){
 const state=meta.extraction;
 if(state?.status!=='VERIFIED_SOURCE_EXTRACTION'||state.ready_for_recreation!==true){
  if(!legacyPreview)throw Error('原视频MG模板提取尚未完成，当前实现已否决；请先按docs/source-extraction.md重建。--legacy-preview仅用于查看旧实现。');
  return 'REJECTED_LEGACY_PREVIEW';
 }
 return 'BUILT_SOURCE_EXTRACTION';
}
