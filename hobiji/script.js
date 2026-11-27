console.log("script.js ir pieslēgts");

const hobiji = ["Programmēšana", "Volejbols", "Peldēšana", "Šahs", "Riteņbraukšana"];

// Index starts at 0. Five hobbies use 0-4. Index 5 gives undefined.
console.log(hobiji.length);
console.log(hobiji[0]);
console.log(hobiji[5]);

// length works after add or delete. With <= one extra line has undefined.
for (let i = 0; i < hobiji.length; i++) {
	console.log(i, hobiji[i]);
}

console.log(Math.random());
console.log(Math.random());
console.log(Math.random());

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const jaukt = document.getElementById("jaukt");
const kartot = document.getElementById("kartot");

function zimetSarakstu() {
	// Clear old rows first. With 5 hobbies, two draws without clear make 10 rows.
	saraksts.innerHTML = "";

	for (let i = 0; i < hobiji.length; i++) {
		const li = document.createElement("li");
		li.textContent = hobiji[i];

		const dzest = document.createElement("button");
		dzest.type = "button";
		dzest.textContent = "Dzēst";
		dzest.addEventListener("click", function () {
			// i is this row index. Draw again to get new indexes.
			hobiji.splice(i, 1);
			zimetSarakstu();
		});

		li.appendChild(dzest);
		saraksts.appendChild(li);
	}

	skaits.textContent = "Hobiji: " + hobiji.length;
}

// HTML source has empty ul. JavaScript makes li in the DOM.

poga.addEventListener("click", function () {
	const teksts = ievade.value.trim();
	if (teksts === "") {
		zina.textContent = "Ieraksti hobiju!";
		ievade.focus();
		return;
	}
	zina.textContent = "";

	hobiji.push(teksts);
	zimetSarakstu();
	console.log(hobiji);
	ievade.value = "";
	ievade.focus();
});

jaukt.addEventListener("click", function () {
	for (let i = hobiji.length - 1; i > 0; i--) {
		// random is below 1. floor gives j from 0 to i. k keeps old value.
		const j = Math.floor(Math.random() * (i + 1));
		const k = hobiji[i];
		hobiji[i] = hobiji[j];
		hobiji[j] = k;
	}
	zimetSarakstu();
});

kartot.addEventListener("click", function () {
	// Plain sort() uses codes. Š goes after V. "lv" uses Latvian letter order.
	hobiji.sort(function (a, b) {
		return a.localeCompare(b, "lv");
	});
	zimetSarakstu();
});

ievade.addEventListener("keydown", function (event) {
	if (event.key === "Enter") {
		poga.click();
	}
});

// F5 runs script again. First 5 hobbies come back. New hobbies are not saved.
zimetSarakstu();
