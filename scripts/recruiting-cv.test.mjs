import assert from "node:assert/strict";
import test from "node:test";
import { CV_ACCEPT, DOCX, PDF, cvContentType, cvExtension } from "../src/util/recruitingCv.ts";

test("only PDF and DOCX have a signed storage extension", () => {
  assert.equal(cvExtension(PDF), "pdf");
  assert.equal(cvExtension(DOCX), "docx");
  for (const value of ["application/msword", "application/zip", "image/jpeg", ".docx", null, ["application/pdf"]]) {
    assert.equal(cvExtension(value), null);
  }
  assert.deepEqual(CV_ACCEPT.split(","), [".pdf", ".docx", PDF, DOCX]);
});

test("the file name must match the MIME type when the browser provides one", () => {
  for (const [name, type] of [["cv.PDF", PDF], ["cv.Docx", DOCX]]) {
    assert.equal(cvContentType({ name, type }), type);
    assert.equal(cvContentType({ name, type: "" }), type);
    assert.equal(cvContentType({ name, type: type === PDF ? DOCX : PDF }), null);
    assert.equal(cvContentType({ name: name + ".exe", type }), null);
  }
  for (const name of ["cv.doc", "cv.docm", "cv.odt", "cv.zip", "cv"]) {
    assert.equal(cvContentType({ name, type: "" }), null);
  }
});
