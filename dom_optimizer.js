// const thread = document.querySelector('#thread');
// document.addEventListener('DOMContentLoaded', init);
// if (document.readyState !== 'complete') {
// 	document.addEventListener('DOMContentLoaded', init);
// } else {
// 	init();
// }
let HEIGHT_THRESHOLD = 20000;

if (typeof browser === 'undefined') {
	// Chrome
	chrome.storage.sync.get({ threshold: 20000 }, (results) => {
		HEIGHT_THRESHOLD = results.threshold;
	});
} else {
	// Firefox
	browser.storage.sync.get({ threshold: 20000 }).then((results) => {
		HEIGHT_THRESHOLD = results.threshold;
	});
}

init();

function init() {
	const firstMessage = document.querySelector(
		'article[data-testid="conversation-turn-1"]'
	);

	if (!firstMessage) {
		// SetTimeout is not optimal for performance, but document onload/readyState doesn't work, likely due to React >:(
		setTimeout(init, 1000);
		return;
	}

	const chatContainer = firstMessage.parentNode;
	const messages = chatContainer.children;

	// let TRIGGER_THRESHOLD = 500;
	// let prevHeight = document.body.scrollHeight;

	const observer = new ResizeObserver(() => {
		// const newHeight = document.body.scrollHeight;

		removeTopMessages(chatContainer, messages);
	});

	observer.observe(chatContainer, { childList: true, subtree: true });

	// Listen for threshold update
	// if (typeof browser === 'undefined') {
	// 	// Chrome
	// 	chrome.runtime.onMessage.addListener((msg) => {
	// 		if (msg.type === 'updateThreshold') {
	// 			HEIGHT_THRESHOLD = msg.value;
	// 			removeTopMessages(chatContainer, messages);
	// 		}
	// 	});
	// } else {
	// 	// Firefox
	// }

	const ext = typeof browser !== 'undefined' ? browser : chrome;
	ext.runtime.onMessage.addListener((msg) => {
		if (msg.type === 'updateThreshold') {
			HEIGHT_THRESHOLD = msg.value;
			removeTopMessages(chatContainer, messages);
		}
	});
}

function removeTopMessages(container, messages) {
	if (container.scrollHeight > HEIGHT_THRESHOLD) {
		if (messages[0]) messages[0].remove();
	}
}

// function addNewMessage(messageElement) {
// }
