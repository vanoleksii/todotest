export const toRegexFromValues = (obj: Record<string, string>) =>
    new RegExp(Object.values(obj).join('|'));