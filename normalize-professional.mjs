import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function visit(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) visit(path);
    else if (entry.isFile() && path.endsWith('.tsx')) {
      let code = readFileSync(path, 'utf8');
      code = code
        .replaceAll('#fff7fa', '#f8f9fb')
        .replaceAll('#33222e', '#17202e')
        .replaceAll('#80606f', '#64748b')
        .replaceAll('#6b5261', '#526075')
        .replaceAll('#4a3743', '#334155')
        .replaceAll('#5a4553', '#3f4b5e')
        .replaceAll('#fffafc', '#fcfcfd')
        .replaceAll('pink-800', 'teal-900')
        .replaceAll('pink-700', 'teal-800')
        .replaceAll('pink-600', 'teal-700')
        .replaceAll('pink-500', 'teal-700')
        .replaceAll('pink-300', 'slate-300')
        .replaceAll('pink-200', 'slate-200')
        .replaceAll('pink-100', 'slate-100')
        .replaceAll('violet-200', 'slate-200')
        .replaceAll('shadow-pink', 'shadow-slate');
      writeFileSync(path, code);
    }
  }
}

visit('src');
