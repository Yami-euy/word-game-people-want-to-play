# RANTAI KATA — Sambung Kata Indonesia

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Yami-euy/word-game-people-want-to-play/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Yami-euy/word-game-people-want-to-play/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**RANTAI KATA** adalah game kata Indonesia yang lengkap dan bisa dimainkan dari awal sampai akhir: sambung kata secepat mungkin, di mana tiap kata harus diawali huruf terakhir kata sebelumnya. Satu huruf salah arah bisa mengunci rantaimu.

## Cara main

1. Ketik sebuah kata Indonesia yang diawali huruf besar di layar, lalu tekan **Enter** atau tombol **Kirim**.
2. Kata harus **benar** (ada di kamus 868 kata), **minimal 3 huruf**, dan **belum dipakai** di rantai ini.
3. Tiap kata memberi **10 poin per huruf** dikali kombo (naik tiap 5 kata, sampai 3x). Tiap kata ke-5 adalah **KATA EMAS** — poin ganda!
4. Waktu tiap kata makin singkat (15 detik, turun sampai 7 detik). Kata salah tidak mengurangi nyawa, tapi **waktu habis mengurangi 1 nyawa** dari 3. Nyawa habis = rantai putus.
5. **Petunjuk** (3x per game, −25 poin) membisikkan satu kata yang bisa dipakai.

Contoh rantai: **MATAHARI** → **IKAN** → **NASI** → **INDAH** → **HARI** …

## Twist-nya

Bukan tebak kata seperti Wordle — di sini **huruf terakhir kata yang kamu mainkan menentukan kata berikutnya**. Kamusnya dikurasi supaya rantai tidak pernah buntu: tidak ada kata yang berakhir di huruf tanpa kelanjutan (J, W, Y, F, V, C, Q, X, Z), dan setiap huruf akhir punya banyak kata pembuka.

## Run it

```sh
node serve.ts
```

Lalu buka http://localhost:8080 — tanpa install, tanpa jaringan. Atau buka `game/index.html` lewat server statis apa pun.

## Struktur

- `game/index.html` — halaman game (judul, papan rantai, input, panel akhir)
- `game/src/main.js` — bootstrap, input keyboard, dan jam permainan
- `game/src/state.js` — state dan transisi game (mulai, kirim kata, nyawa, petunjuk)
- `game/src/chain.js` — aturan wordplay murni (validasi kata, skor, kombo, KATA EMAS)
- `game/src/words.js` — kamus 868 kata Indonesia + pencarian kata
- `game/src/render.js` — semua yang pemain lihat, digambar dari state
- `game/src/shots.js` — adegan screenshot deterministik (`?shot=start|play|golden|end`)
- `game/src/sound.js` — bunyi WebAudio prosedural (tanpa file suara)
- `game/src/config.js` — angka-angka tuning (nyawa, waktu, skor)
- `game/src/random.js` — RNG berseed untuk adegan screenshot
- `main.ts` — program hand-in: menyalin `game/` + `screenshots/` ke `/output` dan menulis `dossier.json`

---

<sub>Entered on [make.fun](https://make.fun/?ref=f72h35ke&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
