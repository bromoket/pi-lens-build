import { createRequire as __pilensCreateRequire } from "node:module"; const require = __pilensCreateRequire(import.meta.url);
import {
  withTreeSitterRoot
} from "./chunk-V6AC6ZVK.js";
import "./chunk-Z54ZSOBZ.js";
import "./chunk-NLHX62DY.js";
import "./chunk-CIA7X2PZ.js";
import "./chunk-HHLXN4WZ.js";
import "./chunk-KTMVA634.js";
import "./chunk-WHH2H52H.js";
import "./chunk-MSTUA23N.js";
import "./chunk-SQ6P77JE.js";
import "./chunk-VSDBQ5L4.js";
import "./chunk-DS242SNK.js";
import "./chunk-SMF6QWNB.js";
import "./chunk-R7SIJES5.js";
import "./chunk-7ZI5XSNC.js";
import "./chunk-IUOGRQO4.js";
import "./chunk-LJDODBBZ.js";
import {
  normalizeEphemeralMapKey,
  normalizeMapKey
} from "./chunk-5LTTHVGG.js";
import "./chunk-J3JEGRZN.js";
import "./chunk-NXL4FFQQ.js";

// dist/clients/lsp/missing-modules.js
import * as fs from "node:fs";
import * as path from "node:path";
var MAX_DECLARING_FILES = 64;
function moduleOf(gone) {
  const stem = path.parse(gone).name;
  const dir = path.dirname(gone);
  return normalizeEphemeralMapKey(stem) === "mod" ? { name: path.basename(dir), dir: path.dirname(dir) } : { name: stem, dir };
}
function isFile(filePath) {
  return fs.statSync(filePath, { throwIfNoEntry: false })?.isFile() === true;
}
function spells(text, name) {
  return normalizeEphemeralMapKey(text).includes(normalizeEphemeralMapKey(name));
}
function pathAttribute(item) {
  const attribute = item.children?.find((node) => node.type === "attribute");
  const parts = attribute?.children ?? [];
  if (parts[0]?.text !== "path")
    return void 0;
  const literal = parts.at(-1)?.text ?? "";
  return literal.slice(literal.indexOf('"') + 1, literal.lastIndexOf('"'));
}
function lostIts(targets, gone) {
  return targets.some((target) => {
    const key = normalizeMapKey(target);
    return key === gone.key || key.startsWith(`${gone.key}/`);
  }) && !targets.some(isFile);
}
function holdsModDeclaration(scope, gone, dirs, beside) {
  let named;
  for (const node of scope.children ?? []) {
    if (node.type === "macro_invocation" || node.type === "ERROR") {
      if (spells(node.text, gone.name))
        return true;
    } else if (node.type === "expression_statement") {
      if (holdsModDeclaration(node, gone, dirs, beside))
        return true;
    } else if (node.type === "attribute_item") {
      named = pathAttribute(node) ?? named;
      if (node.text.includes("cfg_attr") && spells(node.text, gone.name))
        return true;
    } else if (node.type === "mod_item") {
      const file = named;
      named = void 0;
      const name = node.childForFieldName?.("name")?.text ?? "";
      const body = node.childForFieldName?.("body");
      const places = file === void 0 ? dirs.map((dir) => path.join(dir, name)) : beside.map((dir) => path.resolve(dir, file));
      if (body) {
        if (holdsModDeclaration(body, gone, places, places))
          return true;
      } else if (places.some((place) => lostIts(file === void 0 ? [`${place}.rs`, path.join(place, "mod.rs")] : [place], gone)))
        return true;
    } else if (!node.type.endsWith("comment"))
      named = void 0;
  }
  return false;
}
async function declaresModule(file, gone) {
  const content = fs.readFileSync(file, "utf-8");
  const { dir, name: stem } = path.parse(file);
  const folder = path.join(dir, stem);
  if (!spells(content, gone.name) && normalizeMapKey(folder) !== gone.key)
    return false;
  const dirs = ["mod", "lib", "main"].includes(stem) ? [dir] : [dir, folder];
  const outcome = await withTreeSitterRoot(file, content, (root) => holdsModDeclaration(root, gone, dirs, [dir]), "missing-modules");
  return outcome.parsed ? outcome.value : true;
}
async function findMissingRustModule(gone) {
  for (const filePath of gone) {
    try {
      if (await stillDeclared(filePath))
        return filePath;
    } catch {
      return filePath;
    }
  }
  return void 0;
}
async function stillDeclared(filePath) {
  if (isFile(filePath))
    return false;
  const { name, dir } = moduleOf(filePath);
  const gone = { key: normalizeMapKey(filePath), name };
  const beside = fs.existsSync(dir) ? fs.readdirSync(dir).filter((entry) => entry.endsWith(".rs")) : [];
  if (beside.length > MAX_DECLARING_FILES)
    return true;
  const files = beside.map((entry) => path.join(dir, entry));
  for (const folder of foldersOfCrate(dir)) {
    files.push(`${folder}.rs`);
    if (folder !== dir)
      for (const owner of ["mod.rs", "lib.rs", "main.rs"])
        files.push(path.join(folder, owner));
  }
  for (const file of files)
    if (isFile(file) && await declaresModule(file, gone))
      return true;
  return false;
}
function foldersOfCrate(dir) {
  const parent = path.dirname(dir);
  return parent === dir || isFile(path.join(dir, "Cargo.toml")) ? [dir] : [dir, ...foldersOfCrate(parent)];
}
function goneUnder(gone, root) {
  const prefix = `${normalizeMapKey(root)}/`;
  return [...gone].filter((key) => key.startsWith(prefix));
}
export {
  findMissingRustModule,
  goneUnder
};
