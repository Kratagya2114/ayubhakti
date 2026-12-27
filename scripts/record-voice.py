"""Records public/voice/<key>-<lang>.mp3 from the words in lib/voice.js.

    pip install edge-tts imageio-ffmpeg
    python scripts/record-voice.py              # every note
    python scripts/record-voice.py hazma-fast   # just the ones named

shortcut: uses Microsoft Edge's read-aloud service (needs internet, no key). For licensed
commercial audio, generate the same two voices with an Azure Speech account instead.
"""
import array, asyncio, json, pathlib, subprocess, sys

import edge_tts, imageio_ffmpeg

ROOT = pathlib.Path(__file__).resolve().parent.parent
VOICES = {"hi": "hi-IN-SwaraNeural", "en": "en-IN-NeerjaNeural"}
RATE = 44100
FF = imageio_ffmpeg.get_ffmpeg_exe()


def ffmpeg(args, data):
    return subprocess.run([FF, "-v", "error", *args], input=data, capture_output=True, check=True).stdout


async def sentence(text, voice):
    for attempt in range(4):  # the service drops a connection now and then
        try:
            mp3 = b"".join([c["data"] async for c in edge_tts.Communicate(text, voice).stream() if c["type"] == "audio"])
            break
        except Exception:
            if attempt == 3:
                raise
            await asyncio.sleep(3)
    pcm = array.array("h", ffmpeg(["-i", "-", "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-"], mp3))
    loud = [i for i, x in enumerate(pcm) if abs(x) > 300]
    assert loud, f"silent recording for: {text}"
    return pcm[max(loud[0] - RATE // 50, 0):loud[-1] + RATE // 10]  # trim the service's long silences


async def main(keys):
    src = (ROOT / "lib" / "voice.js").read_text(encoding="utf-8")
    notes = json.loads(src[src.index("{", src.index("VOICE =")):src.rindex("}") + 1])
    for key in keys or notes:
        for lang, voice in VOICES.items():
            audio = array.array("h")
            for text in notes[key][lang]:
                audio += await sentence(text, voice)
                audio += array.array("h", bytes(RATE * 2 * 35 // 100))  # 0.35 s between sentences
            out = ROOT / "public" / "voice" / f"{key}-{lang}.mp3"
            ffmpeg(["-y", "-f", "s16le", "-ac", "1", "-ar", str(RATE), "-i", "-", "-b:a", "64k", str(out)], audio.tobytes())
            print(f"{out.name}: {len(notes[key][lang])} sentences, {len(audio) / RATE:.0f}s")


asyncio.run(main(sys.argv[1:]))
