# Virtual Spot Scout launch plan

## Before buying a domain

Pick one public brand. The homepage uses Virtual Spot Scout and the navbar uses Virtual Scout. Check name conflicts, first-year cost and renewals before buying. Keep the current deployment available for rollback.

1. Invite a small group to play all six games. Test with two devices, a late join, a reload, a disconnect and a rematch. Check phone landscape and portrait. For Auto Rush, finish a fare in each vehicle in order across matches. Check that the other driver sees vehicle changes.
2. Measure time from Start to first controllable frame on a midrange phone. The Auto Rush JS chunk is about 204 KB compressed and its model directory is about 3 MB. Profile rendering with bloom on and off before adding more meshes. Try reduced resolution on slow devices.
3. Review commercial usage and attribution for every model, map, street image, recording, font and cover. Record source, author, terms and proof for each. Retain road attribution. Resolve unknown rights before monetization.
4. Review room ownership and movement validation before offering prizes or competitive rankings. The driving client currently reports positions. Check logs for nicknames and identifiers and set retention limits.

## Domain cutover

- Attach the chosen domain to the frontend deployment. Use the DNS records shown by the host. Choose one canonical hostname and redirect the other. Verify HTTPS.
- Set backend `FRONTEND_ORIGINS` to the exact public origins separated by commas, for example `https://example.com,https://www.example.com`. Redeploy the backend first. Set frontend `VITE_SOCKET_SERVER_URL` to the HTTPS backend origin and rebuild. Deploy both versions together for garage support.
- Set an absolute production social preview image URL in index.html. Check link previews and the favicon. Test a shared room link in a fresh browser, including direct refresh. Browser saves stay on their original origin.
- Add individual game guides with screenshots and original strategy examples. Link them from the homepage. Include public pages in a sitemap and keep room URLs out of search results.

## First revenue experiment

Publish contact, privacy and terms pages based on actual data flows, including maps, local saves and multiplayer hosting. Review audience ages, target regions, ad network rules and consent handling before loading tracking or ad code. Keep ads disabled until those checks and provider approval are complete.

Measure a week of starts, completed matches and rematches without ads. Then test one clearly labeled, fixed-size sponsor placement below the homepage guides. Keep gameplay, touch controls and room invitations clear. Compare completion rate, repeat visits, page speed and net revenue per thousand visits with the baseline. Remove the placement if it hurts play or causes layout shifts. Add ads.txt only with verified publisher entries.

## Next game proposal — Signal Shift

Two to four players run a Hyderabad intersection for 90 seconds. Each controls a signal. Queued buses score more than cars and a delayed ambulance costs the team time. Only compatible directions can turn green. A solo player controls all signals.

Prototype one top-down junction using a small SVG board, keyboard and touch buttons. Reuse room codes and ready checks. Have the server run a seeded queue and validate signal changes with a clearance interval. End with a team score, longest wait and one-click rematch. Test simultaneous requests, dropped connections and deterministic scoring. Compare rematches against Trivia before building a second junction.
