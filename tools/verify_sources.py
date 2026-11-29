"""核对所有风格的正式来源、作品号与公开入口是否一致。"""
import json
from pathlib import Path
import re


def verify_sources(root):
    styles = json.loads((root / 'index.json').read_text())['styles']
    for style in styles:
        library = root / style['path']
        source = json.loads((library / '风格.json').read_text())['reference_source']
        url = source['url']
        patterns = {
            'douyin': r'https://www\.douyin\.com/video/(\d+)',
            'xiaohongshu': r'https://www\.xiaohongshu\.com/explore/([0-9a-f]{24})',
        }
        assert source['platform'] in patterns, f"{style['id']}：不支持的来源平台"
        match = re.fullmatch(patterns[source['platform']], url)
        assert match, f"{style['id']}：缺少该平台的正式作品链接"
        assert source['video_id'] == match.group(1), f"{style['id']}：作品号不一致"
        assert style['reference_url'] == url, f"{style['id']}：根索引来源不一致"
        assert source['verification'].strip() and source['rights'].strip()
        for path in (root / 'README.md', library / 'README.md'):
            assert f']({url})' in path.read_text(), f'{path}：缺少可点击来源'
    return len(styles)


if __name__ == '__main__':
    print(json.dumps({'status': 'PASS', 'styles': verify_sources(Path(__file__).resolve().parents[1])}))
