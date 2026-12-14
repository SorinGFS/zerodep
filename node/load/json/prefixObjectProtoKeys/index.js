'use strict';
// JSON.parse reviver: _ prefix prototype names without overwriting existing fields.
// usually the JSON files created from js are clean, this protection aims the files created in other languages
function prefixObjectProtoKeys(key, value) {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) return value;
    // Keep already-authored prefixed names in place and use the first free spelling.
    for (const name of Object.keys(value)) {
        if (!Object.hasOwn(Object.prototype, name)) continue;
        let destination = '_' + name;
        // A chain of prefixed names may already exist in the same record.
        while (Object.hasOwn(value, destination) || Object.hasOwn(Object.prototype, destination)) {
            destination = '_' + destination;
        }
        Object.defineProperty(value, destination, Object.getOwnPropertyDescriptor(value, name));
        delete value[name];
    }
    return value;
}

module.exports = prefixObjectProtoKeys;
