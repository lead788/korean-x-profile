'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getXProfile: { path: "/rest/x_profile", method: "POST" },
	getXPost: { path: "/rest/x_post", method: "POST" },
};

/** X 프로필 조회 */
function getXProfile(input, options) {
	return request(OPS.getXProfile, input, options);
}

/** X 게시물 조회 */
function getXPost(input, options) {
	return request(OPS.getXPost, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getXProfile: bind(getXProfile),
		getXPost: bind(getXPost),
	};
}

module.exports = getXProfile;
module.exports.default = getXProfile;
Object.assign(module.exports, { getXProfile, getXPost, createClient, ApickError });
