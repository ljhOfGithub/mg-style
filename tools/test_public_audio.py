import tempfile,unittest,hashlib
from pathlib import Path
from verify_public_audio import verify_public_audio

class PublicAudioTest(unittest.TestCase):
    def test_registered_cc0_and_empty_legacy(self):
        with tempfile.TemporaryDirectory()as t:
            p=Path(t);self.assertEqual(verify_public_audio(p,{}),0)
            f=p/'music.mp3';f.write_bytes(b'fixture');row={'path':'music.mp3','license':'CC0-1.0','license_url':'https://creativecommons.org/publicdomain/zero/1.0/','source_url':'https://example.org/track','author':'fixture','sha256':hashlib.sha256(f.read_bytes()).hexdigest()}
            self.assertEqual(verify_public_audio(p,{'public_audio_assets':[row]}),1)
            with self.assertRaises(AssertionError):verify_public_audio(p,{})
            for key,value in [('license','unknown'),('sha256','0'*64),('source_url','')]:
                with self.subTest(key=key),self.assertRaises(AssertionError):verify_public_audio(p,{'public_audio_assets':[{**row,key:value}]})
    def test_path_escape(self):
        with tempfile.TemporaryDirectory()as t:
            with self.assertRaises(AssertionError):verify_public_audio(Path(t),{'public_audio_assets':[{'path':'../private.mp3'}]})

if __name__=='__main__':unittest.main()
