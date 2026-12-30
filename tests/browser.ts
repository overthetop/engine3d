/* How the tests, the benchmark and the check of the live site start Chromium. */
import { existsSync } from 'node:fs';

const INSTALLED = '/opt/pw-browsers/chromium';

/** Use a Chromium that is already on this machine, if there is one. */
export const executablePath = existsSync(INSTALLED) ? INSTALLED : undefined;

/** Draw in software, for machines without a graphics card. */
export const SOFTWARE_GL = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
