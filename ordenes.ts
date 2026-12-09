// ordenes.ts: las funciones de la lección 2.2.

// Arma el texto de una orden para la pantalla, como «Orden 1003: Ana».
export function textoOrden(numero: number, tecnico: string | null): string {
	return `Orden ${numero}: ${tecnico ?? "sin técnico"}`;
}

// Imita una consulta a la base: la promesa recibe la orden 100 milisegundos
// después, o recibe un error si la orden no existe.
export function buscarOrden(
	numero: number,
): Promise<{ numero: number; tecnico: string | null }> {
	return new Promise((entregar, rechazar) => {
		setTimeout(() => {
			if (numero === 1003) {
				entregar({ numero: 1003, tecnico: "Ana" });
			} else if (numero === 1004) {
				entregar({ numero: 1004, tecnico: null });
			} else if (numero === 1005) {
				entregar({ numero: 1005, tecnico: "Luis" });
			} else {
				rechazar(new Error(`La orden ${numero} no existe`));
			}
		}, 100);
	});
}
