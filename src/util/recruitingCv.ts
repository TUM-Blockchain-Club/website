// Storage policy is shared by all form versions, including immutable PDF-only forms.
export const PDF = "application/pdf";
export const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
export const CV_ACCEPT = `.pdf,.docx,${PDF},${DOCX}`;
export const CV_MAX_BYTES = 5 * 1024 * 1024;

export const cvExtension = (type: unknown) => (type === PDF ? "pdf" : type === DOCX ? "docx" : null);

export const cvContentType = (file: Pick<File, "name" | "type">) => {
  const expected = /\.pdf$/i.test(file.name) ? PDF : /\.docx$/i.test(file.name) ? DOCX : null;
  return expected && (!file.type || file.type === expected) ? expected : null;
};
