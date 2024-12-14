export function calculateScore(distance, gameMode) {
	if (gameMode === 1) {
		if (distance < 20) {
			return 5000;
		} else if (distance < 100) {
			return 4800;
		} else if (distance < 300) {
			return 4500;
		} else if (distance < 1000) {
			return 3500;
		} else if (distance < 2000) {
			return 3000;
		} else if (distance < 5000) {
			return 1500;
		} else if (distance < 7000) {
			return 300;
		} else if (distance < 10000) {
			return 200;
		} else if (distance < 13000) {
			return 100;
		} else if (distance < 20000) {
			return 0;
		} else return 0;
	} else if (gameMode === 2) {
		if (distance < 2) {
			return 5000;
		} else if (distance < 7) {
			return 4500;
		} else if (distance < 12) {
			return 4000;
		} else if (distance < 20) {
			return 3500;
		} else if (distance < 40) {
			return 3000;
		} else if (distance < 60) {
			return 2000;
		} else if (distance < 100) {
			return 1000;
		} else if (distance < 300) {
			return 500;
		} else if (distance < 700) {
			return 300;
		} else if (distance < 1000) {
			return 100;
		} else if (distance < 1430) {
			return 10;
		} else return 0;
	} else {
		if (distance < 10) {
			return 5000;
		} else if (distance < 30) {
			return 4800;
		} else if (distance < 70) {
			return 4500;
		} else if (distance < 120) {
			return 4000;
		} else if (distance < 180) {
			return 3500;
		} else if (distance < 270) {
			return 3000;
		} else if (distance < 400) {
			return 2000;
		} else if (distance < 700) {
			return 1500;
		} else if (distance < 1200) {
			return 1000;
		} else if (distance < 1700) {
			return 700;
		} else if (distance < 2000) {
			return 500;
		} else if (distance < 3000) {
			return 200;
		} else if (distance < 3500) {
			return 100;
		} else if (distance < 4000) {
			return 50;
		} else if (distance < 5000) {
			return 10;
		} else return 0;
	}
}
