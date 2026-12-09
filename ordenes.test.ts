import { expect, test } from "vitest";
import { buscarOrden, textoOrden } from "./ordenes.ts";

test("devuelve el técnico de la orden 1003", () => {
	expect(textoOrden(1003, "Ana")).toBe("Orden 1003: Ana");
});

test("devuelve sin técnico para la orden 1004", () => {
	expect(textoOrden(1004, null)).toBe("Orden 1004: sin técnico");
});

test("busca la orden 1005", async () => {
	const orden = await buscarOrden(1005);
	expect(orden).toEqual({ numero: 1005, tecnico: "Luis" });
});

test("da un error con la orden 2000, que no existe", async () => {
	await expect(buscarOrden(2000)).rejects.toThrow("La orden 2000 no existe");
});
