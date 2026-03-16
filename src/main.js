import './style.css';
import { getRandomInt } from './utils';
import Mobile from './mobile';
import MobileBox from './mobileBox';

const canvas = document.getElementById('mobiles');
const ctx = canvas.getContext('2d');

// Identifiant du "timer"
let animationTimer = 0;
let starttime = 0;
// Fréquence d'affichage maximum
const maxfps = 60;
const interval = 1000 / maxfps;

// Fonction permettant de démarrer l'animation
function startRAF(timestamp = 0) {
	animationTimer = requestAnimationFrame(startRAF);
	if (starttime === 0) starttime = timestamp;
	let delta = timestamp - starttime;
	if (delta >= interval) {
		// Appel à la fonction d'animation
		anim('rebound');
		starttime = timestamp - (delta % interval);
	}
}

// Fonction permettant d'arrêter l'animation
function stopRAF() {
	cancelAnimationFrame(animationTimer);
	animationTimer = 0;
}

//ctx.fillStyle = 'green';
//ctx.fillRect(10, 10, 150, 100);

/*
const mob1 = new Mobile(ctx, 100, 100, 3, -2, 10, 'disk');
mob1.draw();

const mob2 = new Mobile(ctx, 200, 200, -2, 4, 20, 'disk');
mob2.draw();

const mob3 = new Mobile(ctx, 100, 300, 1, 3, 30, 'rect');
mob3.draw();
*/

const canvasWidth = ctx.canvas.width;
const canvasHeight = ctx.canvas.height;

const shapeTab = ['rect', 'disk'];
const nMob = 50;
const mobTab = [];
for (let i = 0; i < nMob; i++) {
	const radius = 0.05 * canvasWidth + getRandomInt(0.2 * canvasWidth);
	const x = getRandomInt(canvasWidth - radius);
	const y = getRandomInt(canvasHeight - radius);
	const vx = 1 + getRandomInt(10);
	const vy = 1 + getRandomInt(10);
	const shapeIndex = getRandomInt(2);

	const mob = new Mobile(ctx, x, y, vx, vy, radius, shapeTab[shapeIndex]);
	mobTab.push(mob);
}

const div = document.getElementById('app');

const divButtons = document.createElement('div');
div.appendChild(divButtons);

/*
const button1 = document.createElement('button');
button1.textContent = 'mob1';
divButtons.appendChild(button1);
button1.addEventListener('click', (event) => {
	mob1.draw();
});

const button2 = document.createElement('button');
button2.textContent = 'mob2';
divButtons.appendChild(button2);
button2.addEventListener('click', (event) => {
	mob2.draw();
});

const button3 = document.createElement('button');
button3.textContent = 'mob3';
divButtons.appendChild(button3);
button3.addEventListener('click', (event) => {
	mob3.draw();
});
*/

function anim(effect) {
	ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
	//ctx.fillStyle = 'rgba(36, 36, 36, 0.5)';
	ctx.fillRect(0, 0, canvas.width, canvas.height);

	if (effect === 'traverse') {
		/*mob1.move();
		mob2.move();
		mob3.move();*/
		mobTab.forEach((mob) => {
			mob.move();
		});
	} else if (effect === 'rebound') {
		/*mob1.moveInBox();
		mob2.moveInBox();
		mob3.moveInBox();*/
		mobTab.forEach((mob) => {
			mob.moveInBox();
		});
	}

	/*mob1.draw();
	mob2.draw();
	mob3.draw();*/
	mobTab.forEach((mob) => {
		mob.draw();
	});
}

const buttonAnim = document.createElement('button');
buttonAnim.textContent = 'Animate';
divButtons.appendChild(buttonAnim);
buttonAnim.addEventListener('click', (event) => {
	if (buttonAnim.textContent === 'Animate') {
		buttonAnim.textContent = 'Stop';
		startRAF();
	} else {
		buttonAnim.textContent = 'Animate';
		stopRAF();
	}
});

const canvas2 = document.getElementById('mobile-boxes');
const ctx2 = canvas2.getContext('2d');

let animationTimer2 = 0;
let starttime2 = 0;

// Fonction permettant de démarrer l'animation
function startRAF2(timestamp = 0) {
	animationTimer2 = requestAnimationFrame(startRAF2);
	if (starttime2 === 0) starttime2 = timestamp;
	let delta = timestamp - starttime2;
	if (delta >= interval) {
		// Appel à la fonction d'animation
		mobileBox1.anim();
		mobileBox2.anim();
		mobileBox3.anim();
		starttime2 = timestamp - (delta % interval);
	}
}

// Fonction permettant d'arrêter l'animation
function stopRAF2() {
	cancelAnimationFrame(animationTimer2);
	animationTimer2 = 0;
}

const div2 = document.getElementById('app2');

const divButtons2 = document.createElement('div');
div2.appendChild(divButtons2);

const mobileBox1 = new MobileBox(ctx2, 50, 50, 100, 300);
mobileBox1.fillBox(30);

const mobileBox2 = new MobileBox(ctx2, 200, 50, 100, 100);
mobileBox2.fillBox(10);

const mobileBox3 = new MobileBox(ctx2, 200, 200, 100, 150);
mobileBox3.fillBox(10);

//startRAF2();

const inputBox = document.createElement('input');
inputBox.type = 'Number';
divButtons2.appendChild(inputBox);

const buttonFillBox = document.createElement('button');
buttonFillBox.textContent = 'Regenerate';
divButtons2.appendChild(buttonFillBox);
buttonFillBox.addEventListener('click', (event) => {
	stopRAF2();
	const nMob = inputBox.value;
	mobileBox1.fillBox(nMob);
	mobileBox2.fillBox(nMob);
	mobileBox3.fillBox(nMob);
	startRAF2();
	const buttonAnimBox = document.getElementById('anim-box');
	if (buttonAnimBox) buttonAnimBox.textContent = 'Stop';
});

const buttonAnimBox = document.createElement('button');
buttonAnimBox.id = 'anim-box';
buttonAnimBox.textContent = 'Animate';
divButtons2.appendChild(buttonAnimBox);
buttonAnimBox.addEventListener('click', (event) => {
	if (buttonAnimBox.textContent === 'Animate') {
		buttonAnimBox.textContent = 'Stop';
		startRAF2();
	} else {
		buttonAnimBox.textContent = 'Animate';
		stopRAF2();
	}
});
