"""对仅含旁白的观看副本加入BGM；复制视频流，旁白1倍速/1倍增益。"""
from pathlib import Path
import argparse,subprocess,json
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('output',type=Path);p.add_argument('--music',type=Path,default=Path(__file__).resolve().parents[1]/'assets/music/plains-of-luminescence-loop.mp3');p.add_argument('--gain',type=float,default=.12);a=p.parse_args()
assert not a.output.exists(),'使用新版本文件名，不覆盖旧文件';assert 0<=a.gain<=1
d=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(a.source)]));v=next(x for x in d['streams']if x['codec_type']=='video');assert any(x['codec_type']=='audio'for x in d['streams']),'需要已有独立旁白音轨';duration=float(v.get('duration',d['format']['duration']))
graph=f'[1:a]atrim=duration={duration},asetpts=PTS-STARTPTS,volume={a.gain},afade=t=in:d=1,afade=t=out:st={max(0,duration-3)}:d=3[m];[0:a][m]amix=inputs=2:duration=first:normalize=0[a]'
cmd=['ffmpeg','-nostdin','-v','error','-i',str(a.source),'-stream_loop','-1','-i',str(a.music),'-filter_complex',graph,'-map','0:v:0','-map','[a]','-c:v','copy','-c:a','flac','-sample_fmt','s32','-strict','-2','-t',str(duration),'-movflags','+faststart',str(a.output)];subprocess.run(cmd,check=True)
print(json.dumps({'output':str(a.output),'video_stream':'copy','voice_rate':1,'voice_gain':1,'music_gain':a.gain,'note':'从未混BGM的文件开始；不要对已混音乐的文件重复叠加'},ensure_ascii=False))
