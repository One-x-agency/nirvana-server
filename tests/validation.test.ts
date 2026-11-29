import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import v from '../src/config/validationSchema.js';
import CustomerSchema from '../src/components/e-commerce/customer/customer.validation.js';
import ServerError from '../src/utils/serverError.js';

describe('shared validation schema', () => {
  it('validates names: length and allowed characters', () => {
    assert.equal(v.name().safeParse('Main Store-01').success, true);
    assert.equal(v.name().safeParse('abc').success, false);
    assert.equal(v.name().safeParse('Store #1!').success, false);
  });

  it('requires a 10-digit phone number', () => {
    assert.equal(v.phoneNumber().safeParse('9876543210').success, true);
    assert.equal(v.phoneNumber().safeParse('98765').success, false);
    assert.equal(v.phoneNumber().safeParse('98765abcde').success, false);
  });

  it('accepts months 0-11 and years 2000-3000', () => {
    assert.equal(v.month().safeParse(0).success, true);
    assert.equal(v.month().safeParse(11).success, true);
    assert.equal(v.month().safeParse(12).success, false);
    assert.equal(v.year().safeParse(1999).success, false);
    assert.equal(v.year().safeParse(2026).success, true);
  });

  it('requires file names to be a UUID plus extension', () => {
    assert.equal(v.fileName().safeParse('0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b.png').success, true);
    assert.equal(v.fileName().safeParse('photo.png').success, false);
  });

  it('only accepts UUID v7', () => {
    assert.equal(v.uuid().safeParse('0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b').success, true);
    assert.equal(v.uuid().safeParse('550e8400-e29b-41d4-a716-446655440000').success, false);
  });

  it('bounds percentages to 0-100 and trims passwords', () => {
    assert.equal(v.percentage().safeParse(100).success, true);
    assert.equal(v.percentage().safeParse(101).success, false);
    assert.equal(v.password().parse('  secret  '), 'secret');
    assert.equal(v.password().safeParse('abcd').success, false);
  });

  it('decodes ISO timestamps into Date objects', () => {
    const d = v.timestamp().parse('2026-01-02T03:04:05.000Z');
    assert.ok(d instanceof Date);
    assert.equal(d.toISOString(), '2026-01-02T03:04:05.000Z');
  });
});

describe('customer validation', () => {
  it('lower-cases emails and trims names', () => {
    assert.equal(CustomerSchema.email().parse('Buyer@Shop.IN'), 'buyer@shop.in');
    assert.equal(CustomerSchema.firstName().parse('  Riya '), 'Riya');
  });

  it('rejects too-short names and phone numbers', () => {
    assert.equal(CustomerSchema.firstName().safeParse('R').success, false);
    assert.equal(CustomerSchema.phoneNumber().safeParse('12345').success, false);
  });

  it('requires GST to be exactly 15 and PAN exactly 10 characters when given', () => {
    assert.equal(CustomerSchema.gstNumber().safeParse(undefined).success, true);
    assert.equal(CustomerSchema.gstNumber().safeParse('22AAAAA0000A1Z5').success, true);
    assert.equal(CustomerSchema.gstNumber().safeParse('22AAAAA0000A1Z').success, false);
    assert.equal(CustomerSchema.panNumber().safeParse('ABCDE1234F').success, true);
    assert.equal(CustomerSchema.panNumber().safeParse('ABCDE1234').success, false);
  });
});

describe('ServerError', () => {
  it('maps a known code to its HTTP status and body', () => {
    const info = new ServerError('NOT_FOUND').info();
    assert.equal(info.httpStatusCode, 404);
    assert.equal(info.body.code, 'not_found');
  });

  it('uses a custom message and details when given', () => {
    const info = new ServerError('FORBIDDEN', 'No access', { id: 7 }).info();
    assert.equal(info.httpStatusCode, 403);
    assert.equal(info.body.message, 'No access');
    assert.deepEqual(info.body.details, { id: 7 });
  });

  it('requires an error code', () => {
    assert.throws(() => new ServerError(undefined as never));
  });
});
