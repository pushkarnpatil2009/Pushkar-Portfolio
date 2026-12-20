import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactSubmission, sanitizeHeaderText } from './contactValidation';
import { generateResumePdfBytes } from './resumePdf';

test('validateContactSubmission rejects empty and malformed inputs', () => {
  const empty = validateContactSubmission({
    name: '',
    email: 'not-an-email',
    message: 'hi',
  });
  assert.equal(empty.ok, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);
});

test('validateContactSubmission flags honeypot spam submissions', () => {
  const spam = validateContactSubmission({
    name: 'Test Bot',
    email: 'bot@example.com',
    message: 'Hello there, checking this form.',
    website: 'https://spam.example.com',
  });
  assert.equal(spam.ok, false);
  assert.equal(spam.isSpam, true);
});

test('validateContactSubmission strips CR/LF from header fields and validates clean data', () => {
  const res = validateContactSubmission({
    name: 'Recruiter\r\nName',
    email: 'recruiter@example.com',
    subject: 'Internship\nOpportunity',
    message: 'We would love to connect regarding an AI engineering internship.',
    website: '',
  });
  assert.equal(res.ok, true);
  assert.equal(res.data?.name, 'Recruiter Name');
  assert.equal(res.data?.subject, 'Internship Opportunity');
  assert.equal(res.data?.email, 'recruiter@example.com');
  assert.equal(sanitizeHeaderText('A\r\nB', 10), 'A B');
});

test('generateResumePdfBytes outputs a valid single-page PDF with verified facts only', () => {
  const bytes = generateResumePdfBytes();
  const pdfText = new TextDecoder().decode(bytes);

  assert.ok(pdfText.startsWith('%PDF-1.4\n'));
  assert.ok(pdfText.trimEnd().endsWith('%%EOF'));
  assert.ok(pdfText.includes('PUSHKAR PATIL'));
  assert.ok(pdfText.includes('officialpushkar09@gmail.com'));
  assert.ok(pdfText.includes('91%'));
  assert.ok(pdfText.includes('75%'));
  assert.ok(pdfText.includes('Pushkar Career OS'));
  assert.equal(pdfText.includes('pushkarpatil09.ai.studio'), false);
});
