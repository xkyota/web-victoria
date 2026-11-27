console.log("script.js ir pieslēgts");

// getElementById gives null if ID is wrong. null has no addEventListener.
const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const zina = document.getElementById("zina");
const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const dzestIzdaritos = document.getElementById("dzest-izdaritos");

function atjaunotSkaitu() {
	skaits.textContent = "Uzdevumi: " + saraksts.children.length;
}

ievade.addEventListener("keydown", function (event) {
	if (event.key === "Enter") {
		poga.click();
	}
});

dzestIzdaritos.addEventListener("click", function () {
	saraksts.querySelectorAll("li.izdarits").forEach(function (li) {
		li.remove();
	});
	atjaunotSkaitu();
});

poga.addEventListener("click", function () {
	console.log(ievade.value);
	const teksts = ievade.value.trim();
	if (teksts === "") {
		zina.textContent = "Ieraksti uzdevumu!";
		ievade.focus();
		return;
	}
	zina.textContent = "";

	const li = document.createElement("li");
	const span = document.createElement("span");
	// textContent shows tags like <b> as text. It does not run user HTML.
	span.textContent = teksts;
	span.setAttribute("role", "checkbox");
	span.setAttribute("aria-checked", "false");
	span.tabIndex = 0;

	li.addEventListener("click", function () {
		const izdarits = li.classList.toggle("izdarits");
		span.setAttribute("aria-checked", String(izdarits));
	});

	span.addEventListener("keydown", function (event) {
		if (event.key === " ") {
			event.preventDefault();
			span.click();
		}
	});

	const dzest = document.createElement("button");
	dzest.type = "button";
	dzest.textContent = "Dzēst";
	dzest.addEventListener("click", function (event) {
		event.stopPropagation();
		li.remove();
		atjaunotSkaitu();
	});

	li.appendChild(span);
	li.appendChild(dzest);

	saraksts.appendChild(li);
	atjaunotSkaitu();
	ievade.value = "";
	ievade.focus();
});

// After F5 list is empty. Tasks live only in DOM, not in saved storage.
