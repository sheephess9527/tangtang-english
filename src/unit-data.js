import unitKeys from '../unit-data/index.json';

export { unitKeys };

const knownUnits = new Set(unitKeys);
const units = new Map();
const pending = new Map();

export const resolveUnitKey = (key) => knownUnits.has(key) ? key : 'B2-1';
export const getUnitData = (key) => units.get(resolveUnitKey(key));
export const getUnitQuestions = (key) => units.get(key)?.questions || [];

function loadUnit(key) {
    if (units.has(key)) return Promise.resolve();
    if (!pending.has(key)) {
        pending.set(key, fetch('/unit-data/' + key + '.json')
            .then((response) => {
                if (!response.ok) throw new Error('Cannot load unit ' + key);
                return response.json();
            })
            .then((unit) => {
                if (!['words', 'grammar', 'sentences', 'questions'].every(field => Array.isArray(unit?.[field])) ||
                    !Array.isArray(unit?.grammarFill?.blanks) || !Array.isArray(unit?.reading?.qs) ||
                    !Array.isArray(unit?.cloze?.qs) || !Array.isArray(unit?.seven?.ans)) {
                    throw new Error('Invalid unit ' + key);
                }
                units.set(key, unit);
            })
            .finally(() => { pending.delete(key); }));
    }
    return pending.get(key);
}

export const loadUnits = (keys) => Promise.all(keys.map(loadUnit));
