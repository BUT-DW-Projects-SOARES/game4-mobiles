/** @module mobileBox */

import { getRandomInt } from './utils';
import Mobile from './mobile';

export default class MobileBox {
	constructor(ctx, x, y, width, height) {
		this.ctx = ctx;
		this.x = x;
		this.y = y;
		this.width = width;
		this.height = height;
		this.mobTab = [];
	}

	fillBox(nMob) {
		// Si le tableau this.mobTab n'est pas vide, on appelle
		// la méthode clearBox() pour le vider
		if (this.mobTab.length) this.clearBox();

		// Vitesses maximales en valeur absolue
		const MAXVX = 20;
		const MAXVY = 20;

		// Rayons minimum et maximum
		const MINRADIUS = 20;
		const MAXRADIUS = 50;

		// Remplissage du tableau de mobiles
		for (let i = 0; i < nMob; i++) {
			// Taille
			const radius = MINRADIUS + getRandomInt(MAXRADIUS - MINRADIUS + 1);

			// Coordonnées x et y du mobile d'indice i tirées
			// aléatoirement à l'intérieur de la boîte
			const x = getRandomInt(this.width - radius);
			const y = getRandomInt(this.height - radius);

			// Vitesses aléatoires comprise entre -MAXVX/Y et MAXVX/Y
			const vx = (getRandomInt(MAXVX + 1) - MAXVX / 2) * 2;
			const vy = (getRandomInt(MAXVY + 1) - MAXVY / 2) * 2;

			// Création de l'objet Mobile d'indice i
			const mob = new Mobile(this.ctx, x, y, vx, vy, radius, 'disk');

			// Ajout de l'objet Mobile créé au tableau mobTab
			this.mobTab.push(mob);
		}
	}

	clearBox() {
		// Suppression des mobiles
		// 1ère solution avec splice
		this.mobTab.splice(0, this.mobTab.length);
		// 2ème solution avec = []
		//this.mobTab = []
	}

	anim() {
		this.ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
		//this.ctx.fillStyle = 'rgba(36, 36, 36, 0.5)';
		this.ctx.fillRect(this.x, this.y, this.width, this.height);

		this.ctx.strokeStyle = 'green';
		this.ctx.lineWidth = 5;
		this.ctx.strokeRect(this.x, this.y, this.width, this.height);

		this.mobTab.forEach((mob) => {
			mob.moveInMobileBox(this.x, this.y, this.width, this.height);
			mob.draw();
		});
	}
}
