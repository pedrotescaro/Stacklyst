# Original Blue Star RPG audio in Meu Mundinho

The file supplied by the user, `BlueStar_RPG.zip`, contains `data.win`, `options.ini` and `rpg.exe`. The extraction reads only the data of the ZIP; it does not run the game. The second file supplied, `Tutorial 3 - RPG (Mais recente) (1).rar`, contains PNG sprites and no audio.

## Reverse engineering and provenance

`data.win` uses a GameMaker `FORM` container. The analysis of the chunks found 22 descriptions in `SOND` and 22 embedded WAV PCM samples in `AUDO`. Each sound description has the original name and, at offset `+32`, the index of the sample in `AUDO`. The names were not inferred from the sound content.

The script `scripts/extract-bluestar-audio.py` checks the envelope, the chunk limits, the group/index of the sample and the WAV signature before converting the 13 resources used. The entry `gml_Object_oGame_Create_0` references sound 17 (`musica_muito_balaco_baco`); the boss events reference sound 19 (`boss_ta_legal`). The association of the tracks with the original names was also checked directly in `SOND` → `AUDO`.

`public/assets/mundinho/audio/manifest.json` records the SHA-256 of the ZIP, of `data.win`, of the original WAV and of the delivered MP3, in addition to index, offset, duration, channels and size. The supplied ZIP does not contain a license file; the manifest records provenance, without assigning a new license to the material.

To reproduce, at the root of the project, provide an FFmpeg with a WAV demuxer and the `libmp3lame` encoder:

```powershell
python scripts/extract-bluestar-audio.py --source "PATH\BlueStar_RPG.zip" --ffmpeg "PATH\ffmpeg.exe"
```

The tracks use 128 kb/s MP3 and the effects 96 kb/s, preserving channels and sample rate. They are 2,567,669 bytes in 13 files; the WAVs and the executable are not distributed with the application.

## Use in the game

| Moment in Meu Mundinho            | Original name              | File            | Original duration |
| --------------------------------- | -------------------------- | --------------- | ----------------- |
| Exploration and common battles    | `musica_muito_balaco_baco` | `world.mp3`     | 102,701 s         |
| Guardião da Fenda (Rift Guardian) | `boss_ta_legal`            | `boss.mp3`      | 29,597 s          |
| Defeat                            | `game_over`                | `defeat.mp3`    | 24,059 s          |
| Start of a confrontation          | `Explosion17`              | `encounter.mp3` | 0,258 s           |
| Selection / attack error          | `Blip_Select35`            | `select.mp3`    | 0,115 s           |
| Attack                            | `Laser_Shoot27`            | `attack.mp3`    | 0,431 s           |
| Hit                               | `hit0`                     | `hit.mp3`       | 1,750 s           |
| Damage received                   | `Hit_Hurt`                 | `hurt.mp3`      | 0,180 s           |
| Healing                           | `Powerup`                  | `heal.mp3`      | 0,275 s           |
| Victory                           | `levelup`                  | `victory.mp3`   | 0,606 s           |
| Flee / spare the boss             | `Powerup33`                | `flee.mp3`      | 0,371 s           |
| Boss projectiles                  | `Laser_Shoot21`            | `volley.mp3`    | 0,240 s           |
| Conversation with the boss        | `voice1`                   | `talk.mp3`      | 0,365 s           |

The table describes how the effects were adapted to the existing events of Meu Mundinho; it does not claim that every action has the same association in the source game. Selection/error and flee/spare share samples with their own volumes.

`BattleAudio` replaces the synthetic oscillators with samples decoded into `AudioBuffer`. The music uses `AudioBufferSourceNode.loop`, with priority for the boss and a single active track. Samples are loaded only after a gesture and stay cached in the session; the defeat music is loaded when needed. Download/decoding failures do not interrupt the game and the next interaction can try to load the music again.

Muting, sending the app to the background and unmounting the screen cancel sources and pending playback requests. Navigating to another scene cancels the long defeat music, preserving the short transition effects. Restarting a fight also cancels the earlier defeat, even when the screen is still `boss` or `battle`.

The mobile builder embeds the same MP3s as local data. The decoder turns the base64 directly into bytes: the offline document's `connect-src 'none'` policy remains intact.

## Validation

- Lifecycle tests check unlocking by gesture, track selection, no overlap, out of order loading, pausing/leaving the boss, mute, background, disposal, transitions, attempts after a failure and restart after defeat.
- The resource test checks the hashes of all MP3s and the association of the boss with sound 19 / audio 1 and of the world with sound 17 / audio 14.
- The Chromium browser decoded the real MP3s and ran the `World` and `VeilBoss` components, including a track change, mute, background and return to the map. Evidence: `artifacts/mundinho/rock-audio-repair/browser-check.json`.
- The local validation of the mobile document is not equivalent to a playback test on an Android/iOS device.
