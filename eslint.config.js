import js from '@eslint/js';
import ts from 'typescript-eslint';
export default ts.config(js.configs.recommended, ...ts.configs.recommended, {languageOptions:{globals:{window:'readonly',document:'readonly',localStorage:'readonly',fetch:'readonly',URL:'readonly',URLSearchParams:'readonly',setTimeout:'readonly',console:'readonly'}}});
