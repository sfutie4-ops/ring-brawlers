ECLIPSE CHESS V12
Open index.html from a web server (the online mode and CPU worker need http/https).
Locally: run  python -m http.server 8000  in this folder and open http://localhost:8000

NEW IN V12
- Main menu with a slow cinematic camera orbit of the living board.
- Online play: quick match by time control, private rooms (4-letter code or invite link),
  challenges from the players-online list, live chat, quick phrases and thrown taunts,
  resign, draw offers, rematch, disconnect protection (60 s), synced clocks.
- Rankings: global ELO leaderboard (start 1200) plus your records on this device.
- three.js effects: bloom, GPU particles (embers, trails, footstep dust, landing shockwaves,
  capture explosions with light flashes and camera shake, check aura, checkmate fireworks),
  molten board rim, selection rune, breathing idle pieces, smooth camera moves.
- Renders at your screen's native refresh rate (60/120/144/240 Hz and up) with an adaptive
  resolution; Settings has quality presets, a frame-rate cap and an FPS meter.

FILES
config.js    Supabase URL + publishable key for online play
fx3d.js      three.js effects engine and render loop
online.js    lobby, matchmaking, rooms, synced matches, ratings
menu.js      main menu, lobby, rankings, settings, profile
ui.css       styles for the new screens
supabase.js  Supabase client library (MIT)
game.js      game engine (three.js + chess.js bundle)

ONLINE BACKEND
Supabase project "Eclipse Chess" (Singapore). Tables chess_players and chess_matches are
read-only to the public; writes go through the functions chess_register, chess_join_match
and chess_finish_match, which check each player's private key stored in their browser.

SPRITE SHEETS
Each cell is 192 x 192 pixels.
avatars.png     4 columns x 3 rows
taunts.png      4 columns x 4 rows
impacts.webp    12 frames x 16 reactions
