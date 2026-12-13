#!/usr/bin/env node
/**
 * Zero-dependency Cross-Platform Skill Installer (Windows / macOS / Linux).
 * Avoids Linux symlinks (fixes Windows EPERM errors like solo-business-os#63) by copying clean self-contained skill folders.
 *
 * Usage:
 *   node scripts/install_skills.mjs --target antigravity|codex|claude|cursor|muse|solo-business-os|all [--dry-run]
 */
'use strict';

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS_SRC = path.join(ROOT, 'skills');
const HOME = os.homedir();

function parseArgs(argv) {
  const args = { target: 'all', dryRun: false };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === '--target' && argv[i + 1]) {
      args.target = argv[i + 1].toLowerCase();
      i++;
    } else if (argv[i] === '--dry-run') {
      args.dryRun = true;
    }
  }
  return args;
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const TARGET_MAP = {
  codex: [path.join(HOME, '.agents', 'skills')],
  claude: [path.join(HOME, '.claude', 'skills')],
  cursor: [path.join(HOME, '.cursor', 'skills')],
  muse: [path.join(HOME, '.config', 'muse', 'skills'), path.join(HOME, '.agents', 'skills')],
  solo-business-os: [path.join(HOME, '.solo-business-os', 'skills'), path.join(HOME, '.agents', 'skills')],
  antigravity: [path.join(HOME, '.gemini', 'config', 'plugins')],
};

const { target, dryRun } = parseArgs(process.argv);
if (!fs.existsSync(SKILLS_SRC)) {
  console.error(`Missing skills directory: ${SKILLS_SRC}`);
  process.exit(1);
}

const pkg = fs.existsSync(path.join(ROOT, 'plugin.json'))
  ? JSON.parse(fs.readFileSync(path.join(ROOT, 'plugin.json'), 'utf8'))
  : { name: path.basename(ROOT) };

const selectedTargets = target === 'all' ? Object.keys(TARGET_MAP) : [target];
const skillDirs = fs
  .readdirSync(SKILLS_SRC, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

const installed = [];
for (const t of selectedTargets) {
  const dirs = TARGET_MAP[t];
  if (!dirs) {
    console.error(`Unknown target: ${t}. Valid: ${Object.keys(TARGET_MAP).join(', ')}, all`);
    process.exit(1);
  }
  for (const baseDir of dirs) {
    if (t === 'antigravity') {
      const pluginDest = path.join(baseDir, pkg.name);
      if (!dryRun) {
        fs.mkdirSync(pluginDest, { recursive: true });
        for (const item of ['plugin.json', 'skills', 'scripts', 'config']) {
          const s = path.join(ROOT, item);
          if (!fs.existsSync(s)) continue;
          const d = path.join(pluginDest, item);
          if (fs.statSync(s).isDirectory()) copyDirRecursive(s, d);
          else fs.copyFileSync(s, d);
        }
      }
      installed.push({ target: t, destination: pluginDest, dryRun });
    } else {
      for (const skillName of skillDirs) {
        const src = path.join(SKILLS_SRC, skillName);
        const dest = path.join(baseDir, skillName);
        if (!dryRun) copyDirRecursive(src, dest);
        installed.push({ target: t, skill: skillName, destination: dest, dryRun });
      }
    }
  }
}

console.log(JSON.stringify({ status: 'OK', repo: pkg.name, installed }, null, 2));
