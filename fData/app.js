const crimeText = document.getElementById("crime");
const submitButton = document.getElementById("submit");
const magnitudeInput = document.getElementById("magnitude");
const specificityInput = document.getElementById("specificity");
const typeInput = document.getElementById("type");

const firebaseConfig = {
    apiKey: "AIzaSyAz2QqeWXlONEScx0ncVN1xbl4HHS1H8-w",
    authDomain: "open-storage-57f9a.firebaseapp.com",
    databaseURL: "https://open-storage-57f9a-default-rtdb.firebaseio.com",
    projectId: "open-storage-57f9a",
    storageBucket: "open-storage-57f9a.firebasestorage.app",
    messagingSenderId: "43784184491",
    appId: "1:43784184491:web:3c159a5cb4836673b50dee"
};
const app = firebase.initializeApp(firebaseConfig);

// keep tracks
let currentLookingAtLaw = {
	text: "", 
	id: ""
};
let buttonLocked = false;

function randomFromArray(array) {
	return array[Math.floor(Math.random() * array.length)];
}

async function submitToDB() {
	if (buttonLocked) return;
	buttonLocked = true;
	submitButton.classList.toggle("lockedbutton", true);
	await firebase.database().ref("freakonomics/solved").push({
		crime: currentLookingAtLaw.text, 
		magnitude: magnitudeInput.value, 
		specificity: specificityInput.value, 
		type: typeInput.value
	});
	await firebase.database().ref(`freakonomics/raw/${currentLookingAtLaw.id}`).remove();
	loadNewOne();
	setTimeout(() => {
		buttonLocked = false;
		submitButton.classList.toggle("lockedbutton", false);
	}, 2000);
}

async function loadNewOne() {
	// search the raw one
	const snapshot = await firebase.database().ref("freakonomics/raw").get();
	const rawData = snapshot.val();
	
	const chosenLaw = randomFromArray(Object.keys(rawData));
	currentLookingAtLaw = {
		id: chosenLaw, 
		text: rawData[chosenLaw]
	}
	crimeText.textContent = `"${currentLookingAtLaw.text}"`;
}

async function loadUpRawData() {
	const rawAnswers = [];

	rawAnswers.forEach(async answer => {
		// add it
		await firebase.database().ref("freakonomics/raw").push(answer.trim());
	});
}

loadNewOne();