import { boot } from './boot';
import { ENGINES } from './engines/registry';
import './ui/styles/index.css';

void boot(ENGINES);
