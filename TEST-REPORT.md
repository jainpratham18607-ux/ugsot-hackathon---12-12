# Squad Pass: Test Report

**Tested:** 12 Dec 2026 · local build at http://127.0.0.1:5175 · Chromium (Claude desktop app's browser pane)
**Method:** a scripted tester clicked the real buttons, typed into the real fields, swiped the cards and signed the canvas. It played three friends (Aarav, Meera, Kabir) in one movie, plus two friends (Riya, Dev) in a Mystery Trip. A second browser tab checked the live updates. Each check below is an automatic assertion against what the page showed or what was saved.
WhatsApp and Bucketlistt links were **captured and checked, not actually opened**, so no messages were sent. The 6 Bucketlistt destination pages were checked separately with a real web request: all returned 200.

## Result

| Area | Checks | Result |
|---|---|---|
| Landing page | 7 | ✅ all pass |
| Create movie + Share | 13 | ✅ all pass |
| Join + 4 scenes + role (×3 friends) | 52 | ✅ all pass |
| Casting board, back-out / come back | 13 | ✅ pass after **bug fix #1** |
| Chicken Market (fake-coin bets) | 9 | ✅ all pass |
| Future album | 9 | ✅ all pass |
| Poster | 7 | ✅ all pass |
| Box Office (tear-your-ticket booking) | 12 | ✅ all pass |
| Mystery Trip | 18 | ✅ all pass |
| Stats, reset, not-found, drag-swipe | 12 | ✅ all pass |
| Live updates across tabs | 1 | ✅ pass |
| 3D world: picker, 6 cities, controls | 20 | ✅ pass after **bug fix #2** |
| 3D world: POV videos | 30 | ✅ all 30 correct |
| Bucketlistt links (real pages) | 6 | ✅ all 200 OK |

## Feature list and what was verified

### Main website
1. **Landing page.** Checked:
   - The "Now casting" screen cycles real adventures (Splash Bungee → 12 KM River Rafting).
   - The chips say "6 cities / 20 real adventures", matching the catalogue.
   - The film strip shows all 20 adventures, there are 4 "how it works" scenes, and a flip card flips on tap.
   - The 3D link points to `world/`, and "Make our movie" opens Create.
2. **Create movie.** Checked:
   - You can't start without a name.
   - Squad size stops at 2 and 10.
   - The genre changes the movie name.
   - Mystery mode swaps the single date for date options, and switching back works.
   - The optional selfie field is there.
3. **Share.** Checked: the invite link, 3 seats with 1 filled, the WhatsApp message containing the link, and the "Link copied" confirmation.
4. **Join.** Checked:
   - A friend sees "Aarav cast you in…".
   - You can't join without a name.
   - A 4th person sees "This cast is full".
5. **Scene 1, Audition.** Checked:
   - There are 6 cards. The buttons work, and so does dragging: right = "I'm in", left = "Nope", up = "Scared but yes".
   - The role logic is right: all-in → **Daredevil**, mixed → **Content Creator**, 3× scared → **Scaredy Cat**.
6. **Scene 2, Budget Envelope.** Checked: the amount shows and the envelope seals. The squad data only ever contains the **lowest** budget (₹3,000); the ₹5,000 never appears.
7. **Scene 3, Stunt Test.** Checked:
   - "I survived" stays locked until the jump, and the scream meter counts taps (10 taps = 70).
   - The 4 safety facts are shown.
   - "Full details" opens the real Bucketlistt page with `?ref=fallinginlove`.
   - The "Convince my parents" card and its family WhatsApp message work.
8. **Scene 4, Contract.** Checked:
   - The sign button stays locked until you sign with your finger.
   - The squad pick respects every veto and the lowest budget: it picked **Giant Swing ₹2,500**.
   - The 10% commitment is ₹250 and correct.
   - The page says no money is taken.
9. **Role reveal and share.** Checked.
10. **Live casting board.** Checked:
    - "1/3 signed" and "Casting pending: 2 not joined yet".
    - The WhatsApp nudge.
    - The board jumps to the poster once everyone has signed.
11. **Back out / come back.** Checked:
    - The warning sheet.
    - The friend is crossed out in the album and on the board.
    - "I'm back in" now resumes at the right scene (see bug #1).
12. **Chicken Market.** Checked:
    - Everyone starts with 100 coins; a 10-coin bet leaves 90.
    - Flake odds show, and you can't bet on someone who already signed.
    - The friend who was bet on is warned about their odds.
    - Locking your seat wins the coins bet on you (110). Betting on someone who backs out wins double (120).
13. **Future album.** Checked:
    - 3 polaroids are actually drawn (pixels checked), with captions.
    - The chip goes "2/3 LOCKED" → "CONFIRMED".
    - Album share, "Save photo 1" and the box office button are there.
14. **Poster.** Checked:
    - The curtain opens.
    - The split title, all 3 stars with their roles, the adventure and the date.
    - The team tag `#FALLINGINLOVE` and the share message.
15. **Box Office.** Checked:
    - The 3-2-1 film countdown.
    - Each friend gets their own ticket with their role, the adventure, the date and their seat.
    - Tearing works three ways (mouse drag, "Tap to tear", keyboard Enter), and each opens `bucketlistt.com/destination/rishikesh?ref=fallinginlove`.
    - The seats turn gold, the counter goes 1/3 → 3/3, and the **FULL HOUSE** banner appears.
    - The nudge lists who hasn't torn yet.
    - Coming back shows the ticket already torn, so there's no second link click.
16. **Mystery Trip.** Checked:
    - You can't commit without a date.
    - The contract hides the adventure, and both friends become **Wildcard**.
    - The reveal stays locked until everyone signs.
    - The pick fits the lowest budget (₹600 ≤ ₹2,000) and is a real catalogue activity.
    - The date is the one most people are free (21 March, 2/2).
    - The reel lands on the pick, and the share message and box office ticket both work.
17. **Stats (/stats).** Every number matched the saved data: 2 movies, 2 fully cast, 5 people, 3 Bucketlistt clicks, 2 bets, 1 mystery trip, 2 back-outs. "Reset demo data" wipes it all.
18. **Not found.** An unknown movie code shows a friendly message.
19. **Live updates across tabs.** A second tab on the movie link updated its seats on its own when friends joined and signed in the first tab.

### 3D world
20. **City picker.** Checked: 6 cities (Rishikesh, Tehri, Mussoorie, Jaipur, Mount Abu, Jim Corbett), each linking to its own fly-over, and the "Back to Squad Pass website" button.
21. **Each city.** Checked:
    - It loads with no script errors and has 5 adventure stops.
    - Scrolling flies the camera (screenshots before and after).
    - "Make our movie" goes to `../#/create`, and "See <city> on Bucketlistt" carries `?ref=fallinginlove`.
22. **Controls.** Checked: Night/Day view, Pause/Play motion, Change city (Esc closes it), and the "← Website" button.
23. **POV videos.** All 30 "Watch the POV" buttons open the expected YouTube clip. Every Mount Abu slot and the Corbett tandem, giant swing and slide-and-jump slots show the "filmed elsewhere" note.

## Bugs found and fixed
1. **"I'm back in" skipped scenes.** A friend who backed out before playing was sent straight to the Contract, so their vetoes and budget were never counted.
   - **Fix:** they now resume at the scene they actually reached (Scene 1 if they never played; the Contract if they had already signed).
   - Retested both cases: pass.
2. **3D world could freeze.** On a Mac, scrolling past the top "bounces" and gives a negative scroll position. The camera path then threw `Cannot read properties of undefined (reading 'x')` inside the animation loop, which stops the animation.
   - **Fix:** the scroll position and camera path position are now kept in range.
   - Retested all 6 cities, scrolling to the end and back: no errors.

## Not verified / limits (honest)
- **Payments and bookings.** By design the app takes no money and books nothing. A torn ticket means "went to Bucketlistt", not "paid".
- **The `fallinginlove` team tag.** It's a placeholder. Bucketlistt has to confirm it will track `?ref=`.
- **Prices.** They are samples.
- **Video content.** All 30 YouTube clips were checked to exist, embed and be short. The footage itself was judged by title; only a few were watched.
- **Things the tester couldn't reach.** Real WhatsApp delivery, the camera/selfie upload from a phone and the actual PNG download were not exercised; their buttons were checked to be present and wired. Real phone touch-drag was simulated with pointer events, not done on a device.
- **One browser.** Everything ran in Chromium on a Mac. Safari and mobile browsers were not tested.
- **Data.** It is saved in one browser only (demo build), so a link opened on another device shows "Movie not found".

## Update: personal profiles (tested 12 Dec 2026, 24/24 pass)
- **Profile icon + colour.** Each friend picks one of 12 icons and 10 colours when creating or joining. The icon appears on seats, the casting board, the poster, the box office, the Chicken Market and the top bar.
- **My Space (`#/m/CODE/me`).** It opens from the profile chip in the top bar. Each person sees only their own:
  - a greeting with their name;
  - their progress and next step;
  - their audition picks;
  - their budget, marked "only you see this";
  - whether the squad pick fits their budget, and their 10% commitment;
  - "Picked for me" from their own yeses;
  - their scream score, coins, bets and ticket status;
  - a way to change their icon.
- **Director's desk (director only).** Shows every friend's live status, with a personal "Nudge <name>" WhatsApp message for each one.
- **Tested:** Meera never sees Aarav's ₹5,000, and only Aarav sees the Director's desk. Kabir's empty state works, icon changes save, and the poster, box office and Chicken Market all show icons with no script errors.
