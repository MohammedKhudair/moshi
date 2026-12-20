# School studio

This recovery branch contains scene sources, synced captions, a printable poster editor and the two audio generators. The playable backup uses the existing US English recordings for lines 389, 588, 144 and 567 in scene one and lines 568 through 572 in scene two. Its synchronized cues are marked lessonClips, which also selects the pages score and enables individual word playback directly from each scene. The original standalone studio narration and score can be generated as follows.

To build from source, run the following at the repository root after installing the dependencies and model files described in lion.py.

```sh
python tools/lion.py /path/to/kokoro-models --school
python tools/savanna.py --school
node tools/check_cinema.cjs
```

The first command replaces school-scenes.js and renders narration and individual words. The second renders the accompanying music. The last checks the six scenes, timings, audio assets, controls and the transition into the original exercises. It needs linkedom installed. Include the generated MP3 files and regenerated cues together before releasing.
