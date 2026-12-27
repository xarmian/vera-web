type Link =
	| { kind: 'pairing'; uri: string }
	| { kind: 'request'; uri: string }
	| { kind: 'missing' }
	| { kind: 'invalid' };

function readRequest(params: URLSearchParams): Link {
	const id = params.get('requestId');
	const topic = params.get('sessionTopic');
	if (!id || !/^\d{1,32}$/.test(id) || !topic || !/^[a-zA-Z0-9]{1,128}$/.test(topic)) {
		return { kind: 'invalid' };
	}
	return { kind: 'request', uri: `voi://wc?requestId=${id}&sessionTopic=${topic}` };
}

export function readLink(params: URLSearchParams): Link {
	let uri = params.get('uri');
	if (!uri) {
		return params.has('requestId') || params.has('sessionTopic')
			? readRequest(params)
			: { kind: 'missing' };
	}

	// Some dApps encode the whole URI twice. Otherwise keep escapes in its query intact.
	if (/^wc%3a/i.test(uri)) {
		try {
			uri = decodeURIComponent(uri);
		} catch {
			return { kind: 'invalid' };
		}
	}

	if (uri.length > 1000 || /\s/.test(uri)) return { kind: 'invalid' };
	const match = /^[wW][cC]:(\/\/)?[a-fA-F0-9]{64}@2(\/wc)?(\?[^#]+)$/.exec(uri);
	if (!match) return { kind: 'invalid' };

	const [, slashes, path, query] = match;
	const inner = new URLSearchParams(query);
	if (!slashes && !inner.has('symKey') && !inner.has('relay-protocol')) {
		return readRequest(inner);
	}

	const key = inner.get('symKey');
	if (path || !key || !/^[a-f0-9]{64}$/i.test(key) || !inner.get('relay-protocol')) {
		return { kind: 'invalid' };
	}
	return { kind: 'pairing', uri };
}
