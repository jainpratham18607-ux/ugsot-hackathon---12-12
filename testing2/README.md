# Testing Squad Pass (experimental copy)

This is the **experimental version** of Squad Pass by Team Falling in Love. The main submission lives in a separate repo.

New in this copy:
- **Real Bucketlistt prices** under every adventure in the 3D city pages, copied from bucketlistt.com on 12 Dec 2026 (`world/bl-prices.js`). Crossed-out prices appear only where Bucketlistt itself shows one.
- **💰 Prices list** for each city: every Bucketlistt activity, with search and sorting.
- **Activity photos** inside the 3D video frames and on hover, taken from each activity's Bucketlistt listing (`world/blphotos/`, list in `world/bl-photos.js`).
- **Squad Deal** (our proposal for Bucketlistt): group coupons of 5% for 4+, 10% for 6+ and 15% for 10+ friends, with one shared code. **Not a live Bucketlistt offer**; the code does not work at checkout.

---

# Squad Pass: The Movie 🎬

**Team Falling in Love · The Next Bet × Bucketlistt buildathon**

Friend-group trips die in the group chat. Squad Pass turns planning one into making a movie:
the director casts the squad, everyone signs their "contract", faces the stunt test, and tears
their ticket at the Box Office to book a real Bucketlistt adventure.

## Run it
No build step. Serve the folder and open it:

```bash
python3 -m http.server 5175
```
Then open http://localhost:5175 (the 3D world is at `/world/`).
Opening `index.html` directly also works for the main site; the 3D world needs a server.

## What's inside
| Path | What it is |
|---|---|
| `index.html` | The whole app: landing, movie creation, personal "My Space" per friend, scenes, casting, album, poster, Box Office ticket tear |
| `world/index.html` | 3D fly-over of 6 Bucketlistt cities (three.js) with real POV videos |
| `world/photos/` | City-card photos from Wikimedia Commons. Credits and licences in `CREDITS.txt` |
| `TEST-REPORT.md` | Every feature listed and tested |
| `NOTES.txt` | Detailed build notes |

## Honest notes
- Friends join from their own phones: each movie syncs live through ntfy.sh (free, no account). ntfy keeps messages about 12 hours, and the app re-saves the movie whenever a squad member opens it. Anyone with the invite link can read that movie's data, so don't put anything secret in it.
- No money is taken. Booking opens the real Bucketlistt page.
- Prices are samples. `TEAM_TAG` in `index.html` is a placeholder referral tag.
- Videos and photos not filmed at a city are labelled on screen as examples.

## Live demo
https://jainpratham18607-ux.github.io/ugsot-hackathon---12-12/ (3D world: add `world/`)
