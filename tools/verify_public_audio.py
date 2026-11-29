"""公开组件仅允许清单绑定且许可明确的CC0音乐。"""
from pathlib import Path
import hashlib

AUDIO_SUFFIXES={'.wav','.mp3','.flac','.m4a','.ogg','.aac','.opus','.aif','.aiff'}
IGNORED={'exports','node_modules','.hyperframes','.git','output'}

def verify_public_audio(library,meta):
    root=Path(library).resolve()
    actual={p.relative_to(root).as_posix()for p in root.rglob('*')if p.is_file()and p.suffix.lower()in AUDIO_SUFFIXES and not any(x in IGNORED for x in p.relative_to(root).parts)}
    rows=meta.get('public_audio_assets',[])
    assert len({x['path']for x in rows})==len(rows),'音频登记重复'
    assert actual=={x['path']for x in rows},'存在未登记音频或登记文件缺失'
    for x in rows:
        p=(root/x['path']).resolve()
        assert p.is_relative_to(root)and p.is_file(),'音频路径越界'
        assert x.get('license')=='CC0-1.0'and x.get('license_url')=='https://creativecommons.org/publicdomain/zero/1.0/','须绑定CC0具体授权'
        assert x.get('source_url','').startswith('https://')and x.get('author'),'缺少曲目来源与作者'
        assert hashlib.sha256(p.read_bytes()).hexdigest()==x['sha256'],'许可绑定的音频版本变化'
    return len(rows)
