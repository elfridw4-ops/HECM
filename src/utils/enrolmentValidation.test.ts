import test from 'node:test';
import assert from 'node:assert/strict';
import { generateReferenceCode, validateEnrolmentForm } from './enrolmentValidation';

test('validateEnrolmentForm flags missing required fields in French', () => {
  const errors = validateEnrolmentForm(
    {
      fullName: ' ',
      email: 'invalide',
      phone: '123',
      cycle: '',
      campus: 'cadjehoun',
      message: '',
    },
    'enrol',
    'fr'
  );
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.cycle);
});

test('validateEnrolmentForm passes valid enrolment payload and trims IME trailing spaces', () => {
  const errors = validateEnrolmentForm(
    {
      fullName: 'Afiavi Kouassi ',
      email: 'afiavi@example.bj ',
      phone: '+229 01 97 00 00 00',
      cycle: 'licence',
      campus: 'cadjehoun',
      message: '',
    },
    'enrol',
    'en'
  );
  assert.deepEqual(errors, {});
});

test('validateEnrolmentForm requires message for adviser mode', () => {
  const errors = validateEnrolmentForm(
    {
      fullName: 'Koffi Mensah',
      email: 'koffi@example.bj',
      phone: '+229 97 12 34 56',
      cycle: 'master',
      campus: 'parakou',
      message: 'Court',
    },
    'adviser',
    'fr'
  );
  assert.ok(errors.message);
});

test('generateReferenceCode formats deterministic prefix', () => {
  assert.equal(generateReferenceCode('HECM', 123456), 'HECM-2026-23456');
});
