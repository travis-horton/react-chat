# react-chat — what changed, in plain words

Newest first.

## December 2026

**react-chat #36: Bump ws from 8.23.2 to 8.23.4** · [PR #36](https://github.com/travis-horton/react-chat/pull/36) · merged 26.1231.1048 · v1.2.12
- Behind the scenes: an automatic dependency update — "Bump ws from 8.23.2 to 8.23.4".

**react-chat #35: library updates wait for the tests** · [PR #35](https://github.com/travis-horton/react-chat/pull/35) · merged 26.1231.1046 · v1.2.11
- Behind the scenes: an automatic library update is now merged only after the chat's tests pass on it. If they fail, the update stays open for a person to look at; before, it was merged as soon as it opened, tested or not.

**react-chat #34: the chat's tests run by themselves** · [PR #34](https://github.com/travis-horton/react-chat/pull/34) · merged 26.1227.2043 · v1.2.10
- Behind the scenes: GitHub now runs the chat's tests on every proposed change and shows whether they passed. They check that the page's scripts are the right ones, up to date, and served.

**react-chat #33: the chat serves its own scripts** · [PR #33](https://github.com/travis-horton/react-chat/pull/33) · merged 26.1226.1558 · v1.2.9
- Behind the scenes: everything the chat page needs now comes from the chat itself, and its code is prepared ahead of time instead of in each visitor's browser, so there is less to download. New tests, run with `npm test`, check that the page's scripts are all there and up to date.
  Try it: open Terminal and paste
      cd ~/code/react-chat && git pull && npm install && PORT=8081 npm start
  then open http://localhost:8081 in two browser windows and join with a different name in each.

**react-chat #32: library updates retry their merge instead of getting stuck** · [PR #32](https://github.com/travis-horton/react-chat/pull/32) · merged 26.1214.1001 · v1.2.8
- Behind the scenes: the automatic Dependabot merge now retries when another update lands first, so a near-simultaneous pair no longer leaves one waiting by hand.

**react-chat #29: Bump body-parser from 1.20.8 to 1.20.9** · [PR #29](https://github.com/travis-horton/react-chat/pull/29) · merged 26.1214.0953 · v1.2.7
- Behind the scenes: an automatic dependency update — "Bump body-parser from 1.20.8 to 1.20.9".

**react-chat #30: Bump qs from 6.16.0 to 6.16.3** · [PR #30](https://github.com/travis-horton/react-chat/pull/30) · merged 26.1214.0939 · v1.2.6
- Behind the scenes: an automatic dependency update — "Bump qs from 6.16.0 to 6.16.3".

**react-chat #31: Dependabot's updates merge themselves** · [PR #31](https://github.com/travis-horton/react-chat/pull/31) · merged 26.1214.0938 · v1.2.5
- Behind the scenes: a new automatic job merges each library update from Dependabot as soon as it opens, then asks the change-log job to record it, so the updates keep landing without anyone clicking merge. (Later corrected on 26.1230: an update is now merged only after the chat's tests pass on it.)

**react-chat #28: Bump ws, engine.io and socket.io-adapter** · [PR #28](https://github.com/travis-horton/react-chat/pull/28) · merged 26.1214.0928 · v1.2.4
- Behind the scenes: an automatic dependency update — "Bump ws, engine.io and socket.io-adapter".

## October 2026

**react-chat #26: the change log keeper, refreshed (current checkout step)** · [PR #26](https://github.com/travis-horton/react-chat/pull/26) · merged 26.1017.1357 · v1.2.3
- Behind the scenes: the automatic job that writes this change log now uses version 7 of GitHub's checkout step instead of version 4, and passes what it saves to GitHub as a list rather than one long line of text. The entries it writes, their version numbers and their tags are the same as before.

**react-chat #25: the change log catches up on entries it missed** · [PR #25](https://github.com/travis-horton/react-chat/pull/25) · merged 26.1015.0728 · v1.2.2
- Behind the scenes: the robot that writes this file after each change now also writes in any earlier finished change it missed, oldest first, with a "recorded late" note when it is more than an hour late. If GitHub won't answer one of its lookups, it skips only that one, records the newest change anyway, and fills the gap on a later run.

**react-chat #24: the chat starts on the website's server** · [PR #24](https://github.com/travis-horton/react-chat/pull/24) · merged 26.1010.2052 · v1.2.1
- **[Packaged on a base the server can run](https://github.com/travis-horton/react-chat/commit/ebdf835)** · merged 26.1010.2052
  Fixed: on the website's server the chat crashed the instant it started and kept restarting, so the page at /chat/ showed an error. It is now packaged on a different base that the server's older hosting software runs without trouble; nothing about the chat itself changed.

**react-chat #23: the chat can live at /chat, ready for the website's server** · [PR #23](https://github.com/travis-horton/react-chat/pull/23) · merged 26.1010.1401 · v1.2.0
- **[Served under a path](https://github.com/travis-horton/react-chat/commit/a488158)** · merged 26.1010.1401
  New: the chat can be started under an address like /chat/, so it can sit inside a bigger website; started the old way it still answers at the top, exactly as before.
  Try it: open Terminal and paste
      cd ~/code/react-chat && npm install && BASE_PATH=/chat PORT=8081 npm start
  then open http://localhost:8081/chat/ in two browser windows and join with a different name in each.
- **[Packaged to run on a server](https://github.com/travis-horton/react-chat/commit/a488158)** · merged 26.1010.1401
  Behind the scenes: added the recipe that packages the chat as a self-contained program for the website's server, running without administrator rights.
- **[Limits against flooding](https://github.com/travis-horton/react-chat/commit/a488158)** · merged 26.1010.1401
  New: names are at most 24 characters and messages at most 500; anyone sending more than 5 messages in 5 seconds has the extra ones dropped; only the newest 50 messages are remembered (the page still shows 20). Nothing is read or judged, only counted, and the chat is still emptied whenever the server restarts.

**react-chat #22: the chat page works again** · [PR #22](https://github.com/travis-horton/react-chat/pull/22) · merged 26.1010.1333 · v1.1.0
- New: the chat page is connected to the chat server again, for the first time since 18.1118. You type a name to join (a name someone is already using is refused with "name taken, try another"), see who's here, and every message you send shows up on everyone's page, newest first, along with a note when someone leaves.
  Try it: open Terminal and paste
      cd ~/code/react-chat && npm install && PORT=8081 npm start
  then open http://localhost:8081 in two browser windows and join with a different name in each.

**react-chat #21: the chat's live-connection library brought up to date** · [PR #21](https://github.com/travis-horton/react-chat/pull/21) · merged 26.1010.1329 · v1.0.4
- Behind the scenes: moved the library that carries messages between people in the chat to its current major version, which clears the last known security warnings (8 to 0); joining, the "name taken" refusal and passing messages along all work the same as before. The chat server can also now be started on any port, still using the standard web port, 80, unless told otherwise, and two unused copies of React were taken off the package list.

**react-chat #19: two unused building blocks removed** · [PR #19](https://github.com/travis-horton/react-chat/pull/19) · merged 26.1010.1230 · v1.0.3
- Behind the scenes: took two borrowed building blocks off the project's list that the chat app never used (the package-installing tool itself, and an unrelated small code loader), almost certainly added by a typing slip. Known security warnings drop from 49 to 8, and the chat server answers, lets people join, and passes messages along exactly as before.

**react-chat #17: the project's past, written down** · [PR #17](https://github.com/travis-horton/react-chat/pull/17) · merged 26.1010.1210 · v1.0.2
- Behind the scenes: the history file now covers the whole project, from its first version to 26.1010, not just today's changes.

**react-chat #10: the stale copy of the borrowed packages is gone** · [PR #10](https://github.com/travis-horton/react-chat/pull/10) · merged 26.1010.1153 · v1.0.1
- Behind the scenes: the project no longer stores its downloaded packages (about 5,600 files of the old, pre-update versions); they are rebuilt from the package list on install, so the chat now runs on the versions the 26.1010 security update chose.

**react-chat #9: security updates for the borrowed building blocks, in one go** · [PR #9](https://github.com/travis-horton/react-chat/pull/9) · merged 26.1010.1150 · v1.0.0
- Behind the scenes: brought the chat app's web server and live-connection library, and the smaller pieces they rely on, up to their makers' patched versions, replacing 5 separate automatic update requests. Known security warnings drop from 81 to 49, and joining the chat and sending a message work the same as before. (Later corrected on 26.1010: the chat server itself still handles joining and messages the same way, but the chat page has not been connected to it since 18.1118, so a message can't actually be sent from the page.) (Later fixed on 26.1010, in react-chat #22: the page is connected again.)
  Behind the scenes: the project now keeps a plain-language history that adds an entry by itself each time a change is merged.

## December 2019

**A blank line, and two security version numbers raised** · [commits](https://github.com/travis-horton/react-chat/commits/master?since=2019-12-14&until=2019-12-14) · merged 19.1214.1032 · v0.3.1
- **[Blank line](https://github.com/travis-horton/react-chat/commit/d0f45ca)** · merged 19.1214.1029
  Behind the scenes: removed an empty line at the top of the chat server's program. Nothing changed in how it runs.
- **[Version numbers](https://github.com/travis-horton/react-chat/commit/175d564)** · merged 19.1214.1032
  Behind the scenes: raised the recorded versions of two borrowed building blocks to the ones that fixed known security problems: npm, the tool that installs them, to 6.13.4 or newer, and react-dom, the part of React that draws pages, to 16.4.2 or newer. Only the version numbers were edited by hand; the record still named the old downloads, so it is not certain the newer versions were ever installed.

## November 2018

**The chat page rebuilt in React, with sample data** · [commit](https://github.com/travis-horton/react-chat/commit/b945a08) · merged 18.1118.1610 · v0.3.0
- **[Chat layout](https://github.com/travis-horton/react-chat/commit/b945a08)** · merged 18.1118.1610
  New: the page now draws, in React, the shape of the new chat: a list of who's online (one sample user, "kiddspazz", joined at 10:30pm), a "you say:" box with a Submit button, and one sample message, "hi, this is travis". It isn't connected to the chat server, so nothing you type is sent; Submit only pops up "good work". The page's colors-and-layout file was deleted, so it shows in the browser's plain default style. (Later replaced on 26.1010 by react-chat #22: the sample user and message are gone, and the page now joins the real chat and sends and shows real messages.)
- **[Server address](https://github.com/travis-horton/react-chat/commit/b945a08)** · merged 18.1118.1610
  Breaking: the server now answers on the standard web port, 80, instead of 8081, so the old address with ":8081" stopped working. On most computers, starting it on port 80 needs administrator rights.

## October 2018

**Practicing React: a comment card** · [commit](https://github.com/travis-horton/react-chat/commit/bad63b3) · merged 18.1022.1226 · v0.2.2
- New: the chat page also opens at the server's plain address, not only at "/index".
  Behind the scenes: the page's script became a practice piece from React's tutorial, a comment card with a profile picture, name, text and date, and a sample profile picture was added. The script asks for a piece that hadn't been written yet, so the page showed nothing.

## August 2018

**The chat server back on, and React's first hello** · [commits](https://github.com/travis-horton/react-chat/commits/master?since=2018-08-19&until=2018-08-19) · merged 18.0819.1504 · v0.2.1
- **[Hello from React](https://github.com/travis-horton/react-chat/commit/93ec04f)** · merged 18.0819.1502
  New: the page now loads React in the browser and shows one heading, "Hello from function component".
  Fixed: the chat server starts again; the 18.0730 change had switched it off. The old chat box is still gone from the page, so the chat can't be used from it.
- **[Blank line](https://github.com/travis-horton/react-chat/commit/4b7606c)** · merged 18.0819.1504
  Behind the scenes: removed one empty line from the page's script.

## July 2018

**First step toward React, and the chat switched off** · [commits](https://github.com/travis-horton/react-chat/commits/master?since=2018-07-30&until=2018-07-30) · merged 18.0730.1647 · v0.2.0
- **[React attempt](https://github.com/travis-horton/react-chat/commit/78077e3)** · merged 18.0730.1615
  Removed: the working chat. The chat box came off the page and the whole chat server was switched off, replaced by a line meant to show "Hello, world!"; that line was put in the server rather than the page, where it can't run, so the app no longer started at all (until 18.0819).
- **[Unused pieces](https://github.com/travis-horton/react-chat/commit/1f3ea2c)** · merged 18.0730.1647
  Behind the scenes: removed two unused lines from the server's program.

**Day one: the chat app** · [commits](https://github.com/travis-horton/react-chat/commits/master?since=2018-07-29&until=2018-07-29) · merged 18.0729.1545 · v0.1.0
- **[The chat](https://github.com/travis-horton/react-chat/commit/872759b)** · merged 18.0729.1514
  New: a chat room that runs in the browser, brought over from an earlier version to be rebuilt with React. It asks for a user name (and asks again if that one is taken), lists who's online and when they joined, shows the latest 20 messages with their times, lets you change your name and announces the change; everything typed is turned into lowercase. It opened at the address "/index" on port 8081.
- **[Building blocks](https://github.com/travis-horton/react-chat/commit/d376015)** · merged 18.0729.1525
  Behind the scenes: added the list of borrowed building blocks the app needs (the web server, the live-connection library, and React for the rebuild to come), together with a full downloaded copy of them, about 5,600 files, stored in the project. A stray empty line was removed at 15:45. (The stored copy was later removed on 26.1010, in react-chat #10.)
- **[Readme](https://github.com/travis-horton/react-chat/commit/4a943bc)** · merged 18.0729.1532
  Behind the scenes: a one-line description of the project: "an attempt to rebuild my chat client/server with a react DOM interface".
