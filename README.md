this is an attempt to rebuild my chat client/server with a react DOM interface

## run it

    npm install
    PORT=8081 npm start              # http://localhost:8081
    BASE_PATH=/chat PORT=8081 npm start   # http://localhost:8081/chat/

`BASE_PATH` moves the whole chat (the page, its files and the live connection)
under a path; that is how www.travish.com/chat/ serves it.

## changing the page

The page's code is `src/client.jsx`. Browsers can't read JSX, so what is served
is `static/client.js`, built from it and committed. After an edit:

    npm run build
    npm test        # also fails if static/client.js was not rebuilt

GitHub runs `npm test` on every pull request too (`.github/workflows/checks.yml`).

React and ReactDOM are served from `static/vendor/`: version 16.14.0, the exact
files from the npm packages (MIT, `static/vendor/LICENSE`; `npm test` checks
their fingerprints). They are kept as files, not as a dependency, so an
automatic update can't swap them: React 19 no longer ships a build a plain page
can load.

## as a container

    docker build -t react-chat .
    docker run --rm -p 8081:8081 react-chat            # http://localhost:8081
    docker run --rm -p 8081:8081 -e BASE_PATH=/chat react-chat

## limits

Nothing is moderated and nothing is saved (a restart empties the chat). To keep
one visitor from spoiling it: names up to 24 characters, messages up to 500,
at most 5 messages (joins count) per connection in any 5 seconds, anything over
4 KB refused, and only the newest 50 messages kept in memory (20 shown).
