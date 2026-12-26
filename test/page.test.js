// The page and the files it needs, asked of the real server under /chat/, the
// way travish.com runs it:  npm test
const test = require('node:test');
const assert = require('node:assert');
const { spawn } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file));

// sha256 of the files inside the npm packages react@16.14.0 and react-dom@16.14.0
const VENDORED = {
	'react-16.14.0.production.min.js': '5cef9367d2bcaba25b74d20e0e139d2cf900e9123e5fde26101aee7f40f6b5cf',
	'react-dom-16.14.0.production.min.js': '4949f4e1cff9e8a960b44c9a8be70bc4bb10216eb4d0123ca61753e0908a0f87',
};

function freePort() {
	return new Promise((resolve, reject) => {
		const probe = net.createServer();
		probe.on('error', reject);
		probe.listen(0, () => {
			const { port } = probe.address();
			probe.close(() => resolve(port));
		});
	});
}

test('React and ReactDOM are the exact published files', () => {
	for (const [file, want] of Object.entries(VENDORED)) {
		const got = crypto.createHash('sha256').update(read(`static/vendor/${file}`)).digest('hex');
		assert.strictEqual(got, want, file);
	}
});

test('static/client.js is what src/client.jsx builds to', () => {
	const { scripts } = JSON.parse(read('package.json'));
	const banner = /--banner:js="([^"]+)"/.exec(scripts.build)[1];
	const { code } = require('esbuild').transformSync(read('src/client.jsx').toString(), { loader: 'jsx', banner });
	assert.strictEqual(read('static/client.js').toString(), code, 'run `npm run build`');
});

test('every script comes from the chat itself, and is served', async t => {
	const port = await freePort();
	const server = spawn(process.execPath, ['server.js'], {
		cwd: root,
		env: { ...process.env, PORT: port, BASE_PATH: '/chat' },
	});
	t.after(() => server.kill());
	await new Promise((resolve, reject) => {
		server.stdout.once('data', resolve);
		server.once('exit', code => reject(new Error(`the server stopped (${code})`)));
	});

	const address = `http://localhost:${port}/chat/`;
	const html = await (await fetch(address)).text();
	const scripts = [...html.matchAll(/<script\b[^>]*>/g)].map(([tag]) => /\bsrc="([^"]+)"/.exec(tag)?.[1]);
	assert.deepStrictEqual(scripts, [
		...Object.keys(VENDORED).map(file => `vendor/${file}`),
		'socket.io/socket.io.js',
		'client.js',
	]);
	assert.doesNotMatch(html, /(src|href)="(https?:)?\/\//, 'nothing from another site');

	for (const script of scripts) {
		const answer = await fetch(new URL(script, address));
		assert.strictEqual(answer.status, 200, script);
		assert.match(answer.headers.get('content-type'), /javascript/, script);
	}
});
