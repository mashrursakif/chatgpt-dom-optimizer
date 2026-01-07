const thresholdText = document.querySelector('#current-threshold');

// Preset options
const presetButtons = document.querySelectorAll('.preset-button');

for (let i = 0; i < presetButtons.length; i++) {
	presetButtons[i].addEventListener('click', handlePresetButton);
}

if (!typeof browser !== 'undefined') {
	// Chrome
	chrome.storage.sync.get({ threshold: 20000 }, (results) => {
		thresholdText.textContent = `Current Threshold: ${results.threshold} px`;
	});
} else {
	// Firefox
}

function handlePresetButton() {
	saveThresholdData(this.dataset.value);
}

// Custom Input
const thresholdInput = document.querySelector('#threshold-input');
const thresholdInputButton = document.querySelector('#input-save-button');
thresholdInputButton.addEventListener('click', () => {
	const value = thresholdInput.value;

	if (value < parseInt(thresholdInput.min)) return;
	saveThresholdData(value);
});

function saveThresholdData(value) {
	const valueInt = parseInt(value);

	if (!typeof browser !== 'undefined') {
		// Chrome
		chrome.storage.sync.set({ threshold: valueInt });

		chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
			chrome.tabs.sendMessage(tabs[0].id, {
				type: 'updateThreshold',
				value: valueInt,
			});
		});
	} else {
		// Firefox
	}
	thresholdText.textContent = `Current Threshold: ${valueInt} px`;
}
