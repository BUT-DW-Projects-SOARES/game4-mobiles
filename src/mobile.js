/** @module mobile */

import { getRandomColor } from './utils';

/**
 * Classe Mobile
 */
export default class Mobile {
	constructor(ctx, x, y, vx, vy, radius, shape) {
		this.ctx = ctx;
		this.x = x;
		this.y = y;
		this.vx = vx;
		this.vy = vy;
		this.radius = radius;
		this.shape = shape;
		this.color = getRandomColor();
	}

	draw() {
		this.ctx.fillStyle = this.color;

		if (this.shape === 'rect') {
			this.ctx.fillRect(this.x, this.y, this.radius, this.radius);
		} else if (this.shape === 'disk') {
			this.ctx.beginPath();
			this.ctx.arc(
				this.x + 0.5 * this.radius,
				this.y + 0.5 * this.radius,
				0.5 * this.radius,
				0.0,
				2 * Math.PI,
			);
			this.ctx.fill();
		}
	}

	move() {
		const canvasWidth = this.ctx.canvas.width;
		const canvasHeight = this.ctx.canvas.height;

		this.x += this.vx;
		this.y += this.vy;

		if (this.x >= canvasWidth) this.x = -this.radius;
		else if (this.x <= -this.radius) this.x = canvasWidth;

		if (this.y >= canvasHeight) this.y = -this.radius;
		else if (this.y <= -this.radius) this.y = canvasHeight;
	}

	moveInBox() {
		const canvasWidth = this.ctx.canvas.width;
		const canvasHeight = this.ctx.canvas.height;

		this.x += this.vx;
		this.y += this.vy;

		if (this.x + this.radius >= canvasWidth) {
			this.x = canvasWidth - this.radius;
			this.vx = -this.vx;
		}

		if (this.x <= 0) {
			this.x = 0;
			this.vx = -this.vx;
		}

		if (this.y + this.radius >= canvasHeight) {
			this.y = canvasHeight - this.radius;
			this.vy = -this.vy;
		}

		if (this.y <= 0) {
			this.y = 0;
			this.vy = -this.vy;
		}

		// Effet des caractéristiques des balles et des
		// frottements : l'amplitude des rebonds s'atténue
		// de plus en plus au fil du temps
		this.vy *= 0.99;
		this.vx *= 0.99;

		// Effet de la gravité : la vitesse augmente
		// selon l'axe vertical (lorsque le mobile a
		// rebondi sur la bordure inférieure, il est
		// contraint à "redescendre")
		this.vy += 0.25;
	}

	moveInMobileBox(x, y, width, height) {
		this.x += this.vx;
		this.y += this.vy;

		if (this.x + this.radius >= x + width) {
			this.x = x + width - this.radius;
			this.vx = -this.vx;
		}

		if (this.x <= x) {
			this.x = x;
			this.vx = -this.vx;
		}

		if (this.y + this.radius >= y + height) {
			this.y = y + height - this.radius;
			this.vy = -this.vy;
		}

		if (this.y <= y) {
			this.y = y;
			this.vy = -this.vy;
		}

		// Effet des caractéristiques des balles et des
		// frottements : l'amplitude des rebonds s'atténue
		// de plus en plus au fil du temps
		this.vy *= 0.99;
		this.vx *= 0.99;

		// Effet de la gravité : la vitesse augmente
		// selon l'axe vertical (lorsque le mobile a
		// rebondi sur la bordure inférieure, il est
		// contraint à "redescendre")
		this.vy += 0.25;
	}
}
