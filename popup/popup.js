const thresholdText = document.querySelector('#current-threshold-value');

// Preset options
const presetButtons = document.querySelectorAll('.preset-button');

let HEIGHT_THRESHOLD;

if (!typeof browser !== 'undefined') {
	// Chrome
	chrome.storage.sync.get({ threshold: 20000 }, (results) => {
		thresholdText.textContent = results.threshold;
		HEIGHT_THRESHOLD = results.threshold;
		addPresetListeners(results.threshold);
	});
} else {
	// Firefox
}

function addPresetListeners(currentValue) {
	for (let i = 0; i < presetButtons.length; i++) {
		presetButtons[i].addEventListener('click', handlePresetButton);

		if (currentValue == parseInt(presetButtons[i].dataset.value)) {
			presetButtons[i].classList.add('selected');
		}
	}
}

function handlePresetButton() {
	saveThresholdData(this.dataset.value);

	for (let i = 0; i < presetButtons.length; i++) {
		presetButtons[i].classList.remove('selected');
	}
	this.classList.add('selected');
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
	thresholdText.textContent = valueInt;
}
