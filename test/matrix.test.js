import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { Matrix } from '../src/matrix.js'

test('sends commands once connected', async (t) => {
	const server = net.createServer().listen(0, '127.0.0.1')
	await once(server, 'listening')
	const connected = Promise.withResolvers()
	const device = new Matrix(
		{ host: '127.0.0.1', port: server.address().port },
		{ onStatus: (status) => status === 'ok' && connected.resolve(), onLog: () => {} },
	)
	t.after(() => {
		device.destroy()
		server.close()
	})
	const [socket] = await once(server, 'connection')
	let received = ''
	const done = Promise.withResolvers()
	const expected = '\r\nr 1 2\r\n'
	socket.on('data', (data) => (received += data).length >= expected.length && done.resolve())
	await connected.promise
	device.send('r 1 2')
	await done.promise
	assert.equal(received, expected)
})
