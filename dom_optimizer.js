// const thread = document.querySelector('#thread');
// document.addEventListener('DOMContentLoaded', init);
// if (document.readyState !== 'complete') {
// 	document.addEventListener('DOMContentLoaded', init);
// } else {
// 	init();
// }
let HEIGHT_THRESHOLD = 15000;

init();

function init() {
	const firstMessage = document.querySelector(
		'article[data-testid="conversation-turn-1"]'
	);

	if (!firstMessage) {
		// SetTimeout is not optimal performance, but document onload/readyState doesn't work, likely due to React >:(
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
}

function removeTopMessages(container, messages) {
	if (container.scrollHeight > HEIGHT_THRESHOLD) {
		messages[0].remove();
	}
}

// function addNewMessage(messageElement) {
// }
