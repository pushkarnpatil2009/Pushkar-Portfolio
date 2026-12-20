import test from 'node:test';
import assert from 'node:assert/strict';
import { getBuddyReply } from './buddy.ts';

test('getBuddyReply answers project queries with Pushkar Career OS and upcoming build', () => {
  const careerOsReply = getBuddyReply('Tell me about Pushkar Career OS');
  assert.match(careerOsReply, /Pushkar Career OS/);
  assert.doesNotMatch(careerOsReply, /github\.com\/pushkarnpatil2009\/(MAKE|Pushkar-Portfolio)/);
  assert.doesNotMatch(careerOsReply, /pushkarpatil09\.ai\.studio/);

  const projectsReply = getBuddyReply('What projects has Pushkar built?');
  assert.match(projectsReply, /Pushkar Career OS/);
  assert.match(projectsReply, /Coming Soon/);
});

test('getBuddyReply answers education queries with verified Class X, XII, and B.Tech data', () => {
  const reply = getBuddyReply('What is his education background?');
  assert.match(reply, /91%/);
  assert.match(reply, /75%/);
  assert.match(reply, /Maharashtra State Board/);
  assert.match(reply, /Zeal College of Engineering & Research/);
});

test('getBuddyReply covers all 5 skill categories', () => {
  const reply = getBuddyReply('Which technical skills does he have?');
  assert.match(reply, /Programming Languages/);
  assert.match(reply, /AI & Machine Learning/);
  assert.match(reply, /Data Science/);
  assert.match(reply, /Web Development/);
  assert.match(reply, /Tools & Platforms/);
});

test('getBuddyReply states honest internship status without inventing companies', () => {
  const reply = getBuddyReply('Is he open to internships?');
  assert.match(reply, /Currently Exploring Opportunities/);
  assert.match(reply, /Internship Opportunities — Coming Soon/);
});

test('getBuddyReply shares certificates count and verification links', () => {
  const reply = getBuddyReply('Show his certificates and verification links');
  assert.match(reply, /27/);
  assert.match(reply, /https:\/\/coursera\.org\/verify\//);
});

test('getBuddyReply provides contact links and unknown fallback cleanly', () => {
  const contactReply = getBuddyReply('How can I contact Pushkar?');
  assert.match(contactReply, /officialpushkar09@gmail\.com/);
  assert.match(contactReply, /linkedin\.com\/in\/pushkar-patil/);
  assert.match(contactReply, /instagram\.com\/pushkar_patil95/);

  const instaReply = getBuddyReply('Share his Instagram');
  assert.match(instaReply, /instagram\.com\/pushkar_patil95/);

  const fallback = getBuddyReply('xyzzy unknown prompt');
  assert.match(fallback, /Pushkar Career OS/);
});
