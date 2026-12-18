#!/usr/bin/env python3
"""Offline helper: derive package-lock.json for this repo from a larger, known-good lockfile
(the app-builder template's), keeping only the packages this repo's package.json needs.

Used because this workspace has no npm registry access. With registry access, prefer
`npm install --package-lock-only`. Usage: derive-lockfile.py <source package-lock.json>
"""
import json
import sys
from pathlib import Path

app = Path(__file__).resolve().parents[2]
pkg = json.loads((app / "package.json").read_text())
src = json.loads(Path(sys.argv[1]).read_text())
packages = src["packages"]


def resolve(from_path: str, name: str):
    p = from_path
    while True:
        cand = (p + "/node_modules/" + name) if p else ("node_modules/" + name)
        if cand in packages:
            return cand
        if not p:
            return None
        idx = p.rfind("/node_modules/")
        p = p[:idx] if idx >= 0 else ""


def walk(roots):
    seen = set()
    stack = list(roots)
    while stack:
        path = stack.pop()
        if path in seen:
            continue
        seen.add(path)
        meta = packages[path]
        deps = dict(meta.get("dependencies", {}))
        deps.update(meta.get("optionalDependencies", {}))
        peer_meta = meta.get("peerDependenciesMeta", {})
        for name in meta.get("peerDependencies", {}):
            if not peer_meta.get(name, {}).get("optional"):
                deps[name] = "*"
        for name in deps:
            r = resolve(path, name)
            if r:
                stack.append(r)
            elif name not in meta.get("optionalDependencies", {}) and name not in meta.get("peerDependencies", {}):
                print(f"warning: {path} needs {name}, not in source lock", file=sys.stderr)
    return seen


def roots(names):
    out = []
    for n in names:
        r = resolve("", n)
        if not r:
            sys.exit(f"{n} is not in the source lockfile")
        out.append(r)
    return out


prod = walk(roots(pkg.get("dependencies", {})))
alls = walk(roots(list(pkg.get("dependencies", {})) + list(pkg.get("devDependencies", {}))))

out_packages = {"": {
    "name": pkg["name"], "version": pkg["version"],
    "dependencies": pkg.get("dependencies", {}), "devDependencies": pkg.get("devDependencies", {}),
    "engines": pkg.get("engines", {}),
}}
for path in sorted(alls):
    meta = {k: v for k, v in packages[path].items() if k not in ("dev", "peer", "devOptional")}
    if path not in prod:
        meta["dev"] = True
    out_packages[path] = meta

lock = {"name": pkg["name"], "version": pkg["version"], "lockfileVersion": 3, "requires": True, "packages": out_packages}
(app / "package-lock.json").write_text(json.dumps(lock, indent=2) + "\n")
print(f"package-lock.json: {len(out_packages) - 1} packages ({len(prod)} production)")
