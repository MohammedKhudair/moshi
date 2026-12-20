# School studio

This recovery branch contains scene sources, synced captions, a printable poster editor and the two audio generators. The original rendered school audio has not been uploaded here. Until it is restored the first unit uses the existing narrated study cards, followed by the poster editor.

To build from source, run the following at the repository root after installing the dependencies and model files described in lion.py.

```sh
python tools/lion.py /path/to/kokoro-models --school
python tools/savanna.py --school
node tools/check_cinema.cjs
```

The first command replaces school-scenes.js and renders narration and individual words. The second renders the accompanying music. The last checks the six scenes, timings, audio assets, controls and the transition into the original exercises. It needs linkedom installed. Include the generated MP3 files and regenerated cues together before releasing.
