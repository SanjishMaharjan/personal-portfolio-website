/** Escapes "<" so article text can never close the script tag it sits in. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c")
