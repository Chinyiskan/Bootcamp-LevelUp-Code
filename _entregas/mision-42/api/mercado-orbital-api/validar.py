"""Valida piezas.json: 15 piezas, campos, tipos, combinaciones y que exista cada imagen."""
import json, os, sys
d = json.load(open("piezas.json", encoding="utf-8"))
campos = {"id": str, "nombre": str, "categoria": str, "clase": str, "ataque": int, "velocidad": int, "blindaje": int, "costo": int, "imagen": str}
err = []
if len(d) != 15: err.append(f"se esperaban 15 piezas y hay {len(d)}")
vistos = set()
for p in d:
    if set(p) != set(campos): err.append(f"{p.get('id')}: campos distintos {set(p) ^ set(campos)}")
    for k, t in campos.items():
        if k in p and (not isinstance(p[k], t) or isinstance(p[k], bool)): err.append(f"{p.get('id')}: {k} debe ser {t.__name__}")
    if p["categoria"] not in ("chasis", "casco", "motor", "alas", "arma"): err.append(f"{p['id']}: categoria")
    if p["clase"] not in ("exploradora", "carga", "combate"): err.append(f"{p['id']}: clase")
    if p["id"] != f"{p['categoria']}-{p['clase']}": err.append(f"{p['id']}: id no coincide")
    if p["id"] in vistos: err.append(f"{p['id']}: repetido")
    vistos.add(p["id"])
    if p["imagen"] != f"img/piezas/{p['id']}.webp" or not os.path.exists(p["imagen"]): err.append(f"{p['id']}: imagen")
print("OK: 15 piezas válidas" if not err else "\n".join(err))
sys.exit(1 if err else 0)
