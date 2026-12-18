import { pathToFileURL } from 'node:url';
import path from 'node:path';

let parentURL;

export async function initialize(data) {
  parentURL = pathToFileURL(path.join(data.root, '..', 'package.json')).href;
}

const isBare = (s) => !s.startsWith('.') && !s.startsWith('/') && !s.startsWith('node:') && !/^[a-z]+:/i.test(s);

export async function resolve(specifier, context, nextResolve) {
  try {
    return await nextResolve(specifier, context);
  } catch (error) {
    if (parentURL && isBare(specifier)) return nextResolve(specifier, { ...context, parentURL });
    throw error;
  }
}
