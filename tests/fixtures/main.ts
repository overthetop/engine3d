/* The page as the tests open it: the same code, and with ?motor one more engine. */
import { boot } from '../../src/boot';
import { ENGINES } from '../../src/engines/registry';
import '../../src/ui/styles/index.css';
import { motor } from './motor/entry';

void boot(new URLSearchParams(location.search).has('motor') ? [...ENGINES, motor] : ENGINES);
